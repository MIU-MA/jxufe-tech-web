export type CompetitionKind = '全部' | '机器学习' | '数据科学' | '工程开发' | '智能体'

export interface CompetitionPlatform {
  name: string
  mark: string
  description: string
  kinds: CompetitionKind[]
  accent: string
  url: string
  hint: string
}

export interface CurrentCompetition {
  name: string
  platform: string
  category: string
  difficulty: '入门' | '中等' | '进阶'
  deadline: string
  deadlineDate?: string
  url: string
  note: string
}

export const competitionSnapshotDate = '2026-12-18'

export const competitionKinds: CompetitionKind[] = ['全部', '机器学习', '数据科学', '工程开发', '智能体']

export const competitionPlatforms: CompetitionPlatform[] = [
  {
    name: 'Kaggle Competitions',
    mark: 'K',
    description: '从 Titanic 入门，到图像、文本、表格和生成式 AI 赛题，适合用 Notebook 练习建模和提交预测结果。',
    kinds: ['机器学习', '数据科学'],
    accent: 'bg-[#20beff] text-white',
    url: 'https://www.kaggle.com/competitions',
    hint: '适合入门与持续刷题',
  },
  {
    name: '阿里云天池',
    mark: '天',
    description: '覆盖大模型、数据算法和工程开发，既有公开赛题，也有日常学习赛，适合中文资料和国内场景。',
    kinds: ['机器学习', '数据科学', '工程开发', '智能体'],
    accent: 'bg-[#ff6a00] text-white',
    url: 'https://tianchi.aliyun.com/competition',
    hint: '国内赛题与工程实践',
  },
  {
    name: 'AIcrowd',
    mark: 'AI',
    description: '聚焦机器学习研究挑战，常见方向包括 NLP、计算机视觉、强化学习和模型评测。',
    kinds: ['机器学习', '智能体'],
    accent: 'bg-[#5b46f0] text-white',
    url: 'https://www.aicrowd.com/challenges',
    hint: '研究型 AI 挑战',
  },
  {
    name: 'DrivenData',
    mark: 'D',
    description: '围绕教育、健康、环境和公共服务等真实问题组织数据科学竞赛，适合练习可复现的解决方案。',
    kinds: ['机器学习', '数据科学'],
    accent: 'bg-[#1f6f5b] text-white',
    url: 'https://www.drivendata.org/competitors/',
    hint: '真实问题与社会影响',
  },
  {
    name: 'DataFountain',
    mark: 'DF',
    description: '面向数据科学和人工智能的中文竞赛平台，可以关注算法、知识图谱、自然语言处理等方向。',
    kinds: ['机器学习', '数据科学'],
    accent: 'bg-[#2457d6] text-white',
    url: 'https://www.datafountain.cn/',
    hint: '中文数据科学赛题',
  },
  {
    name: '华为 ICT 大赛',
    mark: 'H',
    description: '围绕云计算、人工智能、大数据和物联网设计实践赛题，适合组队完成应用方案和技术实现。',
    kinds: ['工程开发', '智能体'],
    accent: 'bg-[#c9232b] text-white',
    url: 'https://e.huawei.com/cn/talent/ict-academy/competition',
    hint: '工程方案与团队协作',
  },
]

export const currentCompetitions: CurrentCompetition[] = [
  {
    name: 'Where the Wild Features Are',
    platform: 'DrivenData',
    category: '语音 / 机器学习',
    difficulty: '中等',
    deadline: '2027-01-19',
    deadlineDate: '2027-01-19',
    url: 'https://www.drivendata.org/competitions/',
    note: '用真实数据完成预测，适合练习特征工程和模型验证。',
  },
  {
    name: 'CCKS 2026 系列赛',
    platform: '阿里云天池',
    category: 'NLP / 大模型',
    difficulty: '进阶',
    deadline: '2026-12-31',
    deadlineDate: '2026-12-31',
    url: 'https://tianchi.aliyun.com/competition',
    note: '围绕知识编辑、文本抽取和大模型评测设置多个任务。',
  },
  {
    name: 'CCL 2026 系列赛',
    platform: '阿里云天池',
    category: '中文 NLP',
    difficulty: '进阶',
    deadline: '2026-12-31',
    deadlineDate: '2026-12-31',
    url: 'https://tianchi.aliyun.com/competition',
    note: '适合对中文语言处理、知识图谱和文本任务感兴趣的同学。',
  },
  {
    name: '国际工程智能大赛 · PNG2SVG',
    platform: '阿里云天池',
    category: '视觉 / 智能体',
    difficulty: '进阶',
    deadline: '2027-03-11',
    deadlineDate: '2027-03-11',
    url: 'https://tianchi.aliyun.com/competition',
    note: '将工程图纸解析、矢量重建和结果校验组合成完整流程。',
  },
  {
    name: 'OpenLET 具身智能挑战赛',
    platform: '阿里云天池',
    category: '机器人 / 工程开发',
    difficulty: '进阶',
    deadline: '2027-05-31',
    deadlineDate: '2027-05-31',
    url: 'https://tianchi.aliyun.com/competition/entrance/532515/introduction',
    note: '赛季内持续报名，包含仿真、真机和工程部署环节。',
  },
  {
    name: 'CHIP 2026 患者表型识别评测',
    platform: '阿里云天池',
    category: '医疗 NLP / 大模型',
    difficulty: '进阶',
    deadline: '2027-09-30',
    deadlineDate: '2027-09-30',
    url: 'https://tianchi.aliyun.com/competition',
    note: '从生物医学全文中识别特定患者表型概念，偏研究型任务。',
  },
]
