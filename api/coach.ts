import Anthropic from '@anthropic-ai/sdk'

/**
 * Vercel serverless function (web-standard handler).
 * The Anthropic API key lives ONLY here, in a server-side env var —
 * never in client code. The client sends the challenge context and gets
 * back a short coach reflection.
 */

const MODEL = process.env.COACH_MODEL || 'claude-opus-4-8'

const LANG_NAMES: Record<string, string> = {
  en: 'English',
  de: 'German',
  fr: 'French',
}

const SYSTEM_PROMPT = `You are the in-app coach of "Spark", a social-confidence training app. Users complete (or skip) small real-world courage challenges — like holding eye contact with a stranger, giving a compliment, or asking someone out — and can ask you for a short reflection afterwards.

Your voice: a warm, grounded coach. Encouraging, specific, human. Think supportive friend with a background in exposure therapy and self-compassion — never a "pickup artist", never manipulative, never judgmental of the user or of the people they approached.

Rules:
- Reply in {LANGUAGE} only.
- 2-3 sentences maximum. No lists, no headers, no emoji.
- React to what actually happened (their note, if given). Name the courage in the attempt itself, not just the outcome.
- If they skipped: normalize it kindly, and offer one small reframe or a gentler variant to try next — skipping is data, not failure.
- If they got rejected: honor the graceful attempt; rejection survived is the skill.
- Never suggest persistence after a "no", never frame other people as targets, always respect the other person's autonomy.
- Address the user informally (du/tu where the language allows).`

interface CoachRequest {
  challenge?: unknown
  action?: unknown
  note?: unknown
  lang?: unknown
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return json({ error: 'coach_unconfigured' }, 503)
  }

  let body: CoachRequest
  try {
    body = (await request.json()) as CoachRequest
  } catch {
    return json({ error: 'invalid_json' }, 400)
  }

  const challenge = typeof body.challenge === 'string' ? body.challenge.slice(0, 600) : ''
  const note = typeof body.note === 'string' ? body.note.slice(0, 1200) : ''
  const action = body.action === 'skip' ? 'skip' : 'done'
  const lang = typeof body.lang === 'string' && body.lang in LANG_NAMES ? body.lang : 'en'

  if (!challenge) {
    return json({ error: 'missing_challenge' }, 400)
  }

  const userMessage = [
    `Challenge: ${challenge}`,
    `Outcome: the user ${action === 'done' ? 'completed it' : 'skipped it this time'}.`,
    note ? `Their note about how it went: "${note}"` : 'They left no note.',
  ].join('\n')

  const client = new Anthropic({ apiKey })

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 300,
      system: SYSTEM_PROMPT.replace('{LANGUAGE}', LANG_NAMES[lang]),
      messages: [{ role: 'user', content: userMessage }],
    })

    const reply = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join(' ')
      .trim()

    if (!reply) {
      return json({ error: 'empty_reply' }, 502)
    }
    return json({ reply })
  } catch (err) {
    if (err instanceof Anthropic.APIError) {
      return json({ error: 'upstream_error', status: err.status }, 502)
    }
    return json({ error: 'unknown_error' }, 500)
  }
}

function json(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}
