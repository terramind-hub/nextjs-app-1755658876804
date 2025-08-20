import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function for merging Tailwind CSS classes
 * Combines clsx for conditional classes and tailwind-merge for deduplication
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats a rating value for display
 * @param rating - The rating value (0-10 scale)
 * @returns Formatted rating string with one decimal place
 */
export function formatRating(rating: number | null | undefined): string {
  if (rating === null || rating === undefined || !Number.isFinite(rating)) {
    return "N/A"
  }
  
  const safeRating = Math.max(0, Math.min(10, rating))
  return safeRating.toFixed(1)
}

/**
 * Formats a year value for display
 * @param year - The year value
 * @returns Formatted year string or fallback
 */
export function formatYear(year: number | string | null | undefined): string {
  if (year === null || year === undefined) {
    return "Unknown"
  }
  
  const yearNum = typeof year === 'string' ? parseInt(year, 10) : year
  
  if (!Number.isFinite(yearNum) || yearNum < 1900 || yearNum > new Date().getFullYear() + 10) {
    return "Unknown"
  }
  
  return yearNum.toString()
}

/**
 * Formats runtime in minutes to hours and minutes
 * @param runtime - Runtime in minutes
 * @returns Formatted runtime string (e.g., "2h 30m")
 */
export function formatRuntime(runtime: number | null | undefined): string {
  if (runtime === null || runtime === undefined || !Number.isFinite(runtime) || runtime <= 0) {
    return "Unknown"
  }
  
  const hours = Math.floor(runtime / 60)
  const minutes = runtime % 60
  
  if (hours === 0) {
    return `${minutes}m`
  }
  
  if (minutes === 0) {
    return `${hours}h`
  }
  
  return `${hours}h ${minutes}m`
}

/**
 * Truncates text to a specified length with ellipsis
 * @param text - The text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text with ellipsis if needed
 */
export function truncateText(text: string | null | undefined, maxLength: number = 150): string {
  if (!text || typeof text !== 'string') {
    return ""
  }
  
  if (text.length <= maxLength) {
    return text
  }
  
  return text.slice(0, maxLength).trim() + "..."
}

/**
 * Generates a random ID string
 * @param length - Length of the ID (default: 8)
 * @returns Random alphanumeric string
 */
export function generateId(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  
  return result
}

/**
 * Debounces a function call
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }
    
    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }
}

/**
 * Safely parses JSON with fallback
 * @param jsonString - JSON string to parse
 * @param fallback - Fallback value if parsing fails
 * @returns Parsed object or fallback
 */
export function safeJsonParse<T>(jsonString: string | null | undefined, fallback: T): T {
  if (!jsonString || typeof jsonString !== 'string') {
    return fallback
  }
  
  try {
    return JSON.parse(jsonString) as T
  } catch {
    return fallback
  }
}

/**
 * Formats a number as a percentage
 * @param value - The value to format (0-1 scale)
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted percentage string
 */
export function formatPercentage(value: number | null | undefined, decimals: number = 0): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "0%"
  }
  
  const percentage = Math.max(0, Math.min(100, value * 100))
  return `${percentage.toFixed(decimals)}%`
}

/**
 * Checks if a value is a valid number
 * @param value - Value to check
 * @returns True if value is a finite number
 */
export function isValidNumber(value: any): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

/**
 * Safely converts a value to a number with fallback
 * @param value - Value to convert
 * @param fallback - Fallback value (default: 0)
 * @returns Safe number value
 */
export function safeNumber(value: any, fallback: number = 0): number {
  if (isValidNumber(value)) {
    return value
  }
  
  if (typeof value === 'string') {
    const parsed = parseFloat(value)
    if (Number.isFinite(parsed)) {
      return parsed
    }
  }
  
  return fallback
}