// Card component with Next.js 15 best practices
import { cn } from "@utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  header?: ReactNode;
  footer?: ReactNode;
  title?: string;
  description?: string;
}

export function Card({ 
  children, 
  className, 
  header, 
  footer, 
  title, 
  description 
}: CardProps) {
  return (
    <div 
      className={cn(
        "rounded-xl border border-gray-200 bg-white text-gray-900 shadow",
        className
      )}
    >
      {(title || description || header) && (
        <div className="p-6 pb-4">
          {header}
          {title && (
            <h3 className="font-semibold text-lg leading-none tracking-tight">
              {title}
            </h3>
          )}
          {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
        </div>
      )}
      <div className={cn(
        "p-6",
        (title || description || header) && "pt-0"
      )}>
        {children}
      </div>
      {footer && (
        <div className="p-6 pt-0">
          {footer}
        </div>
      )}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn("p-6 pb-4", className)}>
      {children}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn("p-6 pt-0", className)}>
      {children}
    </div>
  );
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn("p-6 pt-0", className)}>
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn(
      "font-semibold text-lg leading-none tracking-tight",
      className
    )}>
      {children}
    </h3>
  );
}

interface CardDescriptionProps {
  children: ReactNode;
  className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={cn("text-sm text-gray-500", className)}>
      {children}
    </p>
  );
}