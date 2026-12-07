import type { VocabItem } from '../../types/learning';
import { resolveSceneInfo, type SceneCategory } from './vocabSceneMatcher';

export interface ResolvedVocabExample {
  exCn: string;
  exPy: string;
  exVi: string;
  isGenerated: boolean;
}

/**
 * Direct external lookup link to Hanzii dictionary for deeper exploration
 * (community examples, stroke order, synonyms, grammar notes).
 */
export function getHanziiWordUrl(hanzi: string): string {
  return `https://hanzii.net/search/word/${encodeURIComponent(hanzi.trim())}?hl=vi`;
}

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Extract a concise, natural Vietnamese gloss from multi-POS dictionary definitions,
 * e.g. "(Danh từ) Lễ phép, phép lịch sự; (Tính từ) Lịch sự" -> "lễ phép, phép lịch sự".
 */
export function extractShortGloss(meaning: string): string {
  const cleaned = meaning
    .replace(/^\([^)]+\)\s*/g, '')
    .split(/[;；]/)[0]
    .replace(/\([^)]+\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return meaning.trim();

  const segments = cleaned
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 2);

  const joined = segments.join(', ');
  if (!joined) return cleaned;
  return joined.charAt(0).toLowerCase() + joined.slice(1);
}

interface ExampleTemplate {
  cn: (h: string) => string;
  py: (p: string) => string;
  vi: (g: string) => string;
}

const ADJECTIVE_TEMPLATES: readonly ExampleTemplate[] = [
  {
    cn: (h) => `这件事处理得非常${h}。`,
    py: (p) => `Zhè jiàn shì chǔlǐ de fēicháng ${p}.`,
    vi: (g) => `Việc này được xử lý vô cùng ${g}.`,
  },
  {
    cn: (h) => `大家都觉得这里非常${h}。`,
    py: (p) => `Dàjiā dōu juéde zhèlǐ fēicháng ${p}.`,
    vi: (g) => `Mọi người đều cảm thấy nơi này rất ${g}.`,
  },
  {
    cn: (h) => `他的表现一直都很${h}。`,
    py: (p) => `Tā de biǎoxiàn yìzhí dōu hěn ${p}.`,
    vi: (g) => `Biểu hiện của anh ấy luôn rất ${g}.`,
  },
];

const ADJECTIVE_PERSON_TEMPLATES: readonly ExampleTemplate[] = [
  {
    cn: (h) => `他平时待人非常${h}。`,
    py: (p) => `Tā píngshí dàirén fēicháng ${p}.`,
    vi: (g) => `Bình thường anh ấy đối xử với mọi người rất ${g}.`,
  },
  {
    cn: (h) => `大家都喜欢性格${h}的朋友。`,
    py: (p) => `Dàjiā dōu xǐhuan xìnggé ${p} de péngyou.`,
    vi: (g) => `Mọi người đều quý những người bạn có tính cách ${g}.`,
  },
];

const VERB_TEMPLATES: readonly ExampleTemplate[] = [
  {
    cn: (h) => `我们需要认真${h}这件事。`,
    py: (p) => `Wǒmen xūyào rènzhēn ${p} zhè jiàn shì.`,
    vi: (g) => `Chúng ta cần nghiêm túc ${g} việc này.`,
  },
  {
    cn: (h) => `他正在努力学习怎么${h}。`,
    py: (p) => `Tā zhèngzài nǔlì xuéxí zěnme ${p}.`,
    vi: (g) => `Anh ấy đang cố gắng học cách ${g}.`,
  },
  {
    cn: (h) => `老师提醒大家一定要及时${h}。`,
    py: (p) => `Lǎoshī tíxǐng dàjiā yídìng yào jíshí ${p}.`,
    vi: (g) => `Thầy giáo nhắc mọi người nhất định phải kịp thời ${g}.`,
  },
  {
    cn: (h) => `遇到问题时，我们应该冷静地${h}。`,
    py: (p) => `Yùdào wèntí shí, wǒmen yīnggāi lěngjìng de ${p}.`,
    vi: (g) => `Khi gặp vấn đề, chúng ta nên bình tĩnh ${g}.`,
  },
];

const NOUN_BY_SCENE: Partial<Record<SceneCategory, readonly ExampleTemplate[]>> = {
  food: [
    {
      cn: (h) => `这家餐厅的${h}非常受欢迎。`,
      py: (p) => `Zhè jiā cāntīng de ${p} fēicháng shòu huānyíng.`,
      vi: (g) => `Món ${g} của nhà hàng này rất được ưa chuộng.`,
    },
    {
      cn: (h) => `我特别喜欢吃这里的${h}。`,
      py: (p) => `Wǒ tèbié xǐhuan chī zhèlǐ de ${p}.`,
      vi: (g) => `Tôi đặc biệt thích ăn ${g} ở đây.`,
    },
  ],
  fruit: [
    {
      cn: (h) => `超市里今天买的${h}非常新鲜。`,
      py: (p) => `Chāoshì lǐ jīntiān mǎi de ${p} fēicháng xīnxiān.`,
      vi: (g) => `${g.charAt(0).toUpperCase() + g.slice(1)} mua ở siêu thị hôm nay rất tươi.`,
    },
  ],
  drink: [
    {
      cn: (h) => `请帮我点一杯${h}，谢谢！`,
      py: (p) => `Qǐng bāng wǒ diǎn yì bēi ${p}, xièxie!`,
      vi: (g) => `Làm ơn gọi giúp tôi một cốc ${g}, cảm ơn!`,
    },
  ],
  clothing: [
    {
      cn: (h) => `这件${h}的款式非常大方。`,
      py: (p) => `Zhè jiàn ${p} de kuǎnshì fēicháng dàfang.`,
      vi: (g) => `Kiểu dáng của ${g} này trông rất thanh lịch.`,
    },
  ],
  animal: [
    {
      cn: (h) => `我们在公园里看到了可爱的${h}。`,
      py: (p) => `Wǒmen zài gōngyuán lǐ kàndào le kě'ài de ${p}.`,
      vi: (g) => `Chúng tôi đã nhìn thấy ${g} đáng yêu trong công viên.`,
    },
  ],
  plant: [
    {
      cn: (h) => `春天来了，院子里的${h}长得很好。`,
      py: (p) => `Chūntiān lái le, yuànzi lǐ de ${p} zhǎng de hěn hǎo.`,
      vi: (g) => `Mùa xuân đến rồi, ${g} trong sân phát triển rất tốt.`,
    },
  ],
  transport: [
    {
      cn: (h) => `我们坐${h}去市区非常方便。`,
      py: (p) => `Wǒmen zuò ${p} qù shìqū fēicháng fāngbiàn.`,
      vi: (g) => `Chúng tôi đi ${g} vào trung tâm thành phố rất tiện lợi.`,
    },
  ],
  travel: [
    {
      cn: (h) => `假期我们计划一起去参观这个${h}。`,
      py: (p) => `Jiàqī wǒmen jìhuà yìqǐ qù cānguān zhège ${p}.`,
      vi: (g) => `Kỳ nghỉ này chúng tôi dự định cùng đi tham quan ${g} này.`,
    },
  ],
  people: [
    {
      cn: (h) => `他是一位经验非常丰富的${h}。`,
      py: (p) => `Tā shì yí wèi jīngyàn fēicháng fēngfù de ${p}.`,
      vi: (g) => `Anh ấy là một ${g} vô cùng giàu kinh nghiệm.`,
    },
  ],
  family: [
    {
      cn: (h) => `周末我经常回去看望我的${h}。`,
      py: (p) => `Zhōumò wǒ jīngcháng huíqù kànwàng wǒ de ${p}.`,
      vi: (g) => `Cuối tuần tôi thường về thăm ${g} của mình.`,
    },
  ],
  health: [
    {
      cn: (h) => `医生提醒我们要多注意${h}方面的问题。`,
      py: (p) => `Yīshēng tíxǐng wǒmen yào duō zhùyì ${p} fāngmiàn de wèntí.`,
      vi: (g) => `Bác sĩ nhắc chúng ta cần chú ý nhiều hơn tới vấn đề ${g}.`,
    },
  ],
  school: [
    {
      cn: (h) => `同学们正在认真准备这次${h}。`,
      py: (p) => `Tóngxuémen zhèngzài rènzhēn zhǔnbèi zhè cì ${p}.`,
      vi: (g) => `Các bạn học sinh đang nghiêm túc chuẩn bị cho ${g} lần này.`,
    },
  ],
  work: [
    {
      cn: (h) => `今天的会议重点讨论了${h}的问题。`,
      py: (p) => `Jīntiān de huìyì zhòngdiǎn tǎolùn le ${p} de wèntí.`,
      vi: (g) => `Cuộc họp hôm nay tập trung thảo luận về vấn đề ${g}.`,
    },
  ],
  money: [
    {
      cn: (h) => `公司今年非常重视${h}的管理。`,
      py: (p) => `Gōngsī jīnnián fēicháng zhòngshì ${p} de guǎnlǐ.`,
      vi: (g) => `Năm nay công ty rất coi trọng việc quản lý ${g}.`,
    },
  ],
  law: [
    {
      cn: (h) => `每个公民都应该了解相关的${h}。`,
      py: (p) => `Měi gè gōngmín dōu yīnggāi liǎojiě xiāngguān de ${p}.`,
      vi: (g) => `Mỗi công dân đều nên tìm hiểu rõ về ${g} liên quan.`,
    },
  ],
  digital: [
    {
      cn: (h) => `现代生活中几乎离不开${h}。`,
      py: (p) => `Xiàndài shēnghuó zhōng jīhū lí bù kāi ${p}.`,
      vi: (g) => `Trong cuộc sống hiện đại hầu như không thể thiếu ${g}.`,
    },
  ],
  music_art: [
    {
      cn: (h) => `观众们都被这场精彩的${h}深深吸引了。`,
      py: (p) => `Guānzhòngmen dōu bèi zhè chǎng jīngcǎi de ${p} shēnshēn xīyǐn le.`,
      vi: (g) => `Khán giả đều bị cuốn hút sâu sắc bởi ${g} đặc sắc này.`,
    },
  ],
  sports: [
    {
      cn: (h) => `经常参加${h}对身体健康很有帮助。`,
      py: (p) => `Jīngcháng cānjiā ${p} duì shēntǐ jiànkāng hěn yǒu bāngzhù.`,
      vi: (g) => `Thường xuyên tham gia ${g} rất có ích cho sức khỏe.`,
    },
  ],
};

const GENERAL_NOUN_TEMPLATES: readonly ExampleTemplate[] = [
  {
    cn: (h) => `在日常生活中，${h}起着非常重要的作用。`,
    py: (p) => `Zài rìcháng shēnghuó zhōng, ${p} qǐ zhe fēicháng zhòngyào de zuòyòng.`,
    vi: (g) => `Trong đời sống hằng ngày, ${g} đóng vai trò vô cùng quan trọng.`,
  },
  {
    cn: (h) => `今天我们一起讨论了关于${h}的话题。`,
    py: (p) => `Jīntiān wǒmen yìqǐ tǎolùn le guānyú ${p} de huàtí.`,
    vi: (g) => `Hôm nay chúng tôi đã cùng thảo luận về chủ đề liên quan đến ${g}.`,
  },
  {
    cn: (h) => `大家对这个${h}都留下了深刻的印象。`,
    py: (p) => `Dàjiā duì zhège ${p} dōu liúxià le shēnkè de yìnxiàng.`,
    vi: (g) => `Mọi người đều có ấn tượng rất sâu sắc về ${g} này.`,
  },
];

const IDIOM_TEMPLATES: readonly ExampleTemplate[] = [
  {
    cn: (h) => `老师经常用“${h}”来形容这种情况。`,
    py: (p) => `Lǎoshī jīngcháng yòng “${p}” lái xíngróng zhè zhǒng qíngkuàng.`,
    vi: (g) => `Thầy giáo thường dùng cụm “${g}” để miêu tả tình huống này.`,
  },
  {
    cn: (h) => `他在文章里恰当地运用了“${h}”。`,
    py: (p) => `Tā zài wénzhāng lǐ qiàdàng de yùnyòng le “${p}”.`,
    vi: (g) => `Cậu ấy đã vận dụng rất khéo léo cách diễn đạt “${g}” trong bài viết.`,
  },
];

const ADVERB_GRAMMAR_TEMPLATES: readonly ExampleTemplate[] = [
  {
    cn: (h) => `在汉语表达中，“${h}”常用来加强语气或衔接上下文。`,
    py: (p) => `Zài Hànyǔ biǎodá zhōng, “${p}” cháng yòng lái jiāqiáng yǔqì huò xiánjiē shàngxiàwén.`,
    vi: (g) => `Trong diễn đạt tiếng Trung, “${g}” thường dùng để nhấn mạnh ngữ khí hoặc nối ý câu.`,
  },
  {
    cn: (h) => `学会灵活运用“${h}”，能让你的中文句子更地道。`,
    py: (p) => `Xuéhuì línghuó yùnyòng “${p}”, néng ràng nǐ de Zhōngwén jùzi gèng dìdao.`,
    vi: (g) => `Biết cách dùng linh hoạt “${g}” sẽ giúp câu tiếng Trung của bạn tự nhiên hơn.`,
  },
];

function pickTemplate(
  templates: readonly ExampleTemplate[],
  seed: number
): ExampleTemplate {
  return templates[seed % templates.length] ?? templates[0];
}

/**
 * Always return a readable, playable Chinese + Pinyin + Vietnamese example sentence
 * for any vocabulary item. Prefers curated corpus examples; generates natural
 * POS + semantic-domain contextual examples whenever a word does not yet have one.
 */
export function resolveVocabExample(item: VocabItem): ResolvedVocabExample {
  if (item.exCn && item.exCn.trim().length > 0) {
    return {
      exCn: item.exCn,
      exPy: item.exPy,
      exVi: item.exVi,
      isGenerated: false,
    };
  }

  const seed = stableHash(`${item.id}:${item.hanzi}`);
  const gloss = extractShortGloss(item.meaning);
  const posLower = item.pos.toLowerCase();
  const primaryPos = posLower.split('/')[0]?.trim() ?? posLower;
  const scene = resolveSceneInfo(item).category;

  let template: ExampleTemplate;

  if (
    primaryPos.includes('thành ngữ') ||
    primaryPos.includes('cụm từ') ||
    item.hanzi.length >= 4
  ) {
    template = pickTemplate(IDIOM_TEMPLATES, seed);
  } else if (
    primaryPos.includes('phó từ') ||
    primaryPos.includes('liên từ') ||
    primaryPos.includes('giới từ') ||
    primaryPos.includes('trợ từ') ||
    primaryPos.includes('thán từ') ||
    primaryPos.includes('lượng từ') ||
    primaryPos.includes('đại từ')
  ) {
    template = pickTemplate(ADVERB_GRAMMAR_TEMPLATES, seed);
  } else if (primaryPos.includes('tính từ')) {
    if (
      scene === 'emotion_pos' ||
      scene === 'emotion_neg' ||
      scene === 'communication' ||
      scene === 'people'
    ) {
      template = pickTemplate(ADJECTIVE_PERSON_TEMPLATES, seed);
    } else {
      template = pickTemplate(ADJECTIVE_TEMPLATES, seed);
    }
  } else if (primaryPos.includes('động từ')) {
    template = pickTemplate(VERB_TEMPLATES, seed);
  } else {
    const sceneTemplates = NOUN_BY_SCENE[scene];
    template = pickTemplate(
      sceneTemplates && sceneTemplates.length > 0
        ? sceneTemplates
        : GENERAL_NOUN_TEMPLATES,
      seed
    );
  }

  return {
    exCn: template.cn(item.hanzi),
    exPy: template.py(item.pinyin),
    exVi: template.vi(gloss),
    isGenerated: true,
  };
}
