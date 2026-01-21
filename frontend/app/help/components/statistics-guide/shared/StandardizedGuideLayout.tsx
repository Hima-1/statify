import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Standardized layout for all statistics guide components
 * Enhanced with modern design patterns and animations
 * Follows the design system defined in globals.css
 */

interface TabConfig {
  id: string;
  label: string;
  icon: LucideIcon;
  component: React.ComponentType;
}

interface StandardizedGuideLayoutProps {
  title: string;
  description: string;
  tabs: TabConfig[];
  defaultTab?: string;
  className?: string;
  children?: React.ReactNode;
  summary?: React.ReactNode;
}

export const StandardizedGuideLayout: React.FC<StandardizedGuideLayoutProps> = ({
  title,
  description,
  tabs,
  defaultTab,
  className,
  children,
  summary
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.id ?? 'overview');

  return (
    <div className={cn(
      "w-full space-y-8 animate-fadeIn",
      "bg-background text-foreground",
      className
    )}>
      {/* Enhanced Header with responsive gradient background */}
      <header className="space-y-2 sm:space-y-3 md:space-y-4 pb-3 sm:pb-4 md:pb-6 border-b border-border">
        <div className="space-y-2 sm:space-y-3">
          <h1 className={cn(
            "text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight break-words",
            "bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent"
          )}>
            {title}
          </h1>
          <p className={cn(
            "text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed break-words",
            "max-w-none sm:max-w-2xl md:max-w-3xl"
          )}>
            {description}
          </p>
        </div>
      </header>

      {/* Enhanced Tabs with better responsive design */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="relative overflow-x-auto pb-1">
          <TabsList className={cn(
            "grid w-full h-auto p-1 min-w-max",
            "bg-muted/50 backdrop-blur-sm",
            "border border-border rounded-lg",
            "shadow-sm",
            // Enhanced mobile-first responsive grid based on tab count
            tabs.length <= 2 && "grid-cols-2",
            tabs.length === 3 && "grid-cols-1 xs:grid-cols-3",
            tabs.length === 4 && "grid-cols-2 sm:grid-cols-4",
            tabs.length === 5 && "grid-cols-2 xs:grid-cols-3 lg:grid-cols-5",
            tabs.length > 5 && "grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6"
          )}>
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <TabsTrigger 
                  key={tab.id} 
                  value={tab.id} 
                  className={cn(
                    "flex items-center justify-center gap-1 sm:gap-2",
                    "px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium",
                    "transition-all duration-200 ease-out",
                    "hover:bg-accent/50 hover:text-accent-foreground",
                    "data-[state=active]:bg-background",
                    "data-[state=active]:text-foreground",
                    "data-[state=active]:shadow-sm",
                    "data-[state=active]:border-border",
                    "rounded-md whitespace-nowrap touch-manipulation",
                    "min-h-[44px] sm:min-h-[36px]"
                  )}
                >
                  <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                  <span className="hidden xs:inline truncate">{tab.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        {/* Enhanced Tab Content with animations */}
        {tabs.map((tab) => {
          const TabComponent = tab.component;
          return (
            <TabsContent 
              key={tab.id} 
              value={tab.id} 
              className={cn(
                "mt-3 sm:mt-4 md:mt-6 lg:mt-8 animate-fadeIn",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "rounded-lg"
              )}
            >
              {summary ? (
                <div className="grid gap-3 sm:gap-4 md:gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem] 2xl:grid-cols-[minmax(0,1fr)_22rem]">
                  <div className="space-y-3 sm:space-y-4 md:space-y-6 min-w-0">
                    <TabComponent />
                  </div>
                  <aside className="lg:block order-first lg:order-last">
                    <div className="lg:sticky lg:top-24 space-y-3 sm:space-y-4">
                      {summary}
                    </div>
                  </aside>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4 md:space-y-6">
                  <TabComponent />
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>

      {/* Additional Content */}
      {children && (
        <div className="mt-6 sm:mt-8 animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
};

export default StandardizedGuideLayout;