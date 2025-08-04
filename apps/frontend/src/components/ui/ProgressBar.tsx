import React from 'react';
import { motion } from 'framer-motion';
import { Progress } from './progress';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  color = 'blue',
  showPercentage = true,
  size = 'md',
  animated = true,
  className
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const colorClasses = {
    blue: '[&>[data-state=complete]]:bg-blue-500',
    green: '[&>[data-state=complete]]:bg-green-500',
    yellow: '[&>[data-state=complete]]:bg-yellow-500',
    red: '[&>[data-state=complete]]:bg-red-500',
    purple: '[&>[data-state=complete]]:bg-purple-500'
  };

  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className={cn(
              'font-medium text-foreground',
              textSizeClasses[size]
            )}>
              {label}
            </span>
          )}
          {showPercentage && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={cn(
                'font-semibold text-foreground',
                textSizeClasses[size]
              )}
            >
              {Math.round(percentage)}%
            </motion.span>
          )}
        </div>
      )}
      
      <div className="relative">
        <Progress
          value={animated ? percentage : percentage}
          className={cn(
            sizeClasses[size],
            colorClasses[color],
            className
          )}
        />
        
        {animated && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full"
          />
        )}
      </div>
      
    </div>
  );
};
