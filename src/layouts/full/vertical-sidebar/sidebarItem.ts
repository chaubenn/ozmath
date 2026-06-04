import {
  MenuIcon,
  CircleIcon,
  HomeIcon,
  ClipboardIcon
} from 'vue-tabler-icons';

export interface menu {
  header?: string;
  title?: string;
  icon?: object;
  to?: string;
  divider?: boolean;
  chip?: string;
  chipColor?: string;
  chipVariant?: string;
  chipIcon?: string;
  children?: menu[];
  disabled?: boolean;
  type?: string;
  subCaption?: string;
}

const sidebarItem: menu[] = [
  { header: 'Dashboard' },
  {
    title: 'Home',
    icon: HomeIcon,
    to: '/starter'
  },
  { divider: true },
  { header: 'Resources' },
  {
    title: 'Subjects',
    icon: MenuIcon,
    to: '#',
    children: [
      {
        title: 'Methods',
        icon: CircleIcon,
        to: '#',
        children: [
          {
            title: 'QCE Problems',
            icon: CircleIcon,
            to: '/math-methods/qce-problems'
          },
          {
            title: 'Extra Problems',
            icon: CircleIcon,
            to: '/math-methods/extra-problems'
          }
        ]
      },
      {
        title: 'Specialist',
        icon: CircleIcon,
        to: '#',
        children: [
          {
            title: 'QCE Problems',
            icon: CircleIcon,
            to: '/specialist-maths/qce-problems'
          },
          {
            title: 'Extra Problems',
            icon: CircleIcon,
            to: '/specialist-maths/extra-problems'
          }
        ]
      }
    ]
  },
  {
    title: 'Exam',
    icon: ClipboardIcon,
    to: '#',
    children: [
      {
        title: 'Practice Exam',
        icon: CircleIcon,
        to: '/practice-test'
      },
      {
        title: 'Exam Results',
        icon: CircleIcon,
        to: '/test-results'
      }
    ]
  }
];

export default sidebarItem;
