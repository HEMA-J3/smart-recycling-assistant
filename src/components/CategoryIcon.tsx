import React from 'react';
import {
  AlertTriangle,
  Cpu,
  Factory,
  FileText,
  HardHat,
  Home,
  Milk,
  ShieldAlert,
  Sprout,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { WasteCategory } from '../types/waste';

interface CategoryIconProps {
  name: WasteCategory['iconName'];
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'Home':
      return <Home className={className} />;
    case 'Milk':
      return <Milk className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'Utensils':
      return <Utensils className={className} />;
    case 'ShieldAlert':
      return <ShieldAlert className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Stethoscope':
      return <Stethoscope className={className} />;
    case 'Factory':
      return <Factory className={className} />;
    case 'Sprout':
      return <Sprout className={className} />;
    case 'HardHat':
      return <HardHat className={className} />;
    case 'AlertTriangle':
      return <AlertTriangle className={className} />;
  }
};
