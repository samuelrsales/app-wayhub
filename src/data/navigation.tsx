import { CalendarDays, House, Search, UserRound } from 'lucide-react';
import type { BottomNavItem } from '../components/ui/BottomNav';

export const mainNavItems: BottomNavItem[] = [
  {
    label: 'Início',
    path: '/home',
    icon: <House size={22} strokeWidth={2.25} aria-hidden="true" />,
  },
  {
    label: 'Buscar',
    path: '/search',
    icon: <Search size={22} strokeWidth={2.25} aria-hidden="true" />,
  },
  {
    label: 'Agenda',
    path: '/history',
    icon: <CalendarDays size={22} strokeWidth={2.25} aria-hidden="true" />,
  },
  {
    label: 'Perfil',
    path: '/profile',
    icon: <UserRound size={22} strokeWidth={2.25} aria-hidden="true" />,
  },
];