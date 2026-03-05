/**
 * 作品/项目数据
 * 按 TECH_DESIGN 使用数组存储，方便后续添加和修改
 */
export interface ProjectItem {
  id: string;
  title: string;
  /** 作品截图 / 封面图 */
  image?: string;
  description?: string;
  /** 详情页或外链 */
  link?: string;
  /** 技术栈标签 */
  tags?: string[];
}

export const projects: ProjectItem[] = [
  {
    id: '1',
    title: '示例项目 A',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    description: '基于 React 的仪表盘应用，支持数据可视化与多维度筛选。',
    link: '#',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    id: '2',
    title: '示例项目 B',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    description: '移动端优先的待办应用，支持离线与同步。',
    link: '#',
    tags: ['Vue', 'PWA', 'IndexedDB'],
  },
  {
    id: '3',
    title: '示例项目 C',
    description: '无封面示例：仅标题、描述与技术栈。',
    tags: ['Node.js', 'GraphQL'],
  },
];
