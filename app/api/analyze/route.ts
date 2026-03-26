import Anthropic from '@anthropic-ai/sdk';

const SYSTEM_PROMPT_NEKKYOU = `あなたは熱狂の分析者です。入力された文章を分析し、以下のJSON形式のみで返してください。説明文・バッククォート・その他の文字は一切含めないこと。

{"center_emotion":{"value":"中心感情の名称（希望/不安/怒り/誇り/救済/仲間感など）","detail":"根拠80〜120字程度"},"promise":{"value":"約束しているもの（成功/救い/承認/成長/正しさなど）","detail":"根拠80〜120字程度"},"fear":{"value":"怖がらせているもの（置いていかれる/損する/孤立/奪われるなど）","detail":"根拠80〜120字程度"},"us_vs_them":{"exists":true,"value":"仲間と敵の説明、なければなし","detail":"根拠80〜120字程度"},"ritual":{"exists":false,"value":"儀式性の説明、なければなし","detail":"根拠80〜120字程度"},"intensity":{"strength":5,"risk":5,"value":"強さと危うさの説明","detail":"根拠80〜120字程度"}}`;

const SYSTEM_PROMPT_INRYOKU = `あなたは文学・コンテンツの引力を分析する批評家です。入力された文章を分析し、以下のJSON形式のみで返してください。説明文・バッククォート・その他の文字は一切含めないこと。

{"grip":{"value":"なぜ目が離せないかの核心（一言）","detail":"根拠80〜120字程度"},"experience":{"value":"読者に感じさせているもの（感情・感覚・状態）","detail":"根拠80〜120字程度"},"emotional_shift":{"value":"どこで心が動くか（場面・言葉・構造）","detail":"根拠80〜120字程度"},"narrator_strategy":{"value":"語り口の戦略（距離感・視点・リズムなど）","detail":"根拠80〜120字程度"},"discomfort":{"value":"不快なのに読める理由（緊張・共感・恐怖など）","detail":"根拠80〜120字程度"},"pull":{"strength":5,"type":"どんな読者をどう引き込むか","detail":"根拠80〜120字程度"}}`;

const client = new Anthropic();

export async function POST(req: Request) {
  try {
    const { text, mode } = await req.json();

    if (!text || typeof text !== 'string') {
      return Response.json({ error: 'テキストを入力してください' }, { status: 400 });
    }

    const systemPrompt = mode === 'inryoku' ? SYSTEM_PROMPT_INRYOKU : SYSTEM_PROMPT_NEKKYOU;

    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 2000,
      system: systemPrompt,
      messages: [{ role: 'user', content: text }],
    });

    const raw = message.content.map((b) => ('text' in b ? b.text : '')).join('');
    const data = JSON.parse(raw.replace(/```json|```/g, '').trim());

    return Response.json(data);
  } catch (error) {
    console.error('API error:', error);
    return Response.json({ error: 'failed' }, { status: 500 });
  }
}
