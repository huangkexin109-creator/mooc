import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  org: string;
  cover: string;
  duration: string;
  durationMinutes: number;
  rating: number;
  students: number;
  category: string;
  difficulty: '入门' | '进阶' | '高级';
  tags: string[];
  description: string;
  badge?: 'HOT' | '高分' | '新课';
  isHot?: boolean;
  isNew?: boolean;
}

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Python 零基础入门',
    instructor: '张教授',
    org: '清华大学',
    cover: 'https://picsum.photos/seed/python/400/225',
    duration: '8分钟',
    durationMinutes: 8,
    rating: 4.9,
    students: 12500,
    category: '热门分类',
    difficulty: '入门',
    tags: ['编程', '入门'],
    description: '适合零基础学员，快速掌握 Python 核心语法。',
    badge: 'HOT',
    isHot: true
  },
  {
    id: '2',
    title: '职场沟通艺术',
    instructor: '李老师',
    org: '北京大学',
    cover: 'https://picsum.photos/seed/work/400/225',
    duration: '12分钟',
    durationMinutes: 12,
    rating: 4.8,
    students: 8900,
    category: '兴趣拓展',
    difficulty: '入门',
    tags: ['职场', '沟通'],
    description: '提升职场软实力，学会高效沟通。',
    badge: '高分'
  },
  {
    id: '3',
    title: '高等数学精讲',
    instructor: '王博士',
    org: '复旦大学',
    cover: 'https://picsum.photos/seed/math/400/225',
    duration: '15分钟',
    durationMinutes: 15,
    rating: 4.7,
    students: 21000,
    category: '考证专区',
    difficulty: '进阶',
    tags: ['学术', '数学'],
    description: '考研、考证必备，深入浅出讲解高数难点。',
    badge: '新课',
    isNew: true
  },
  {
    id: '4',
    title: 'UI 设计基础',
    instructor: '陈设计师',
    org: '中央美院',
    cover: 'https://picsum.photos/seed/design/400/225',
    duration: '10分钟',
    durationMinutes: 10,
    rating: 4.9,
    students: 5600,
    category: '热门分类',
    difficulty: '入门',
    tags: ['设计', 'UI'],
    description: '从零开始学习 UI 设计，掌握行业标准。',
    badge: 'HOT'
  },
  {
    id: '5',
    title: '英语口语速成',
    instructor: 'Sarah',
    org: '外研社',
    cover: 'https://picsum.photos/seed/english/400/225',
    duration: '5分钟',
    durationMinutes: 5,
    rating: 4.6,
    students: 15000,
    category: '兴趣拓展',
    difficulty: '入门',
    tags: ['语言', '英语'],
    description: '碎片化时间练口语，地道表达张口就来。'
  },
  {
    id: '6',
    title: '深度学习实战',
    instructor: '赵专家',
    org: '中科院',
    cover: 'https://picsum.photos/seed/ai/400/225',
    duration: '25分钟',
    durationMinutes: 25,
    rating: 4.9,
    students: 3200,
    category: '热门分类',
    difficulty: '高级',
    tags: ['AI', '深度学习'],
    description: '掌握深度学习核心算法，解决实际问题。',
    badge: '高分'
  }
];
