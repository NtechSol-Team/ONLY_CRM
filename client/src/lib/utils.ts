import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Pagination helper - extracts data from paginated response
export function extractPaginatedData<T>(response: any): T[] {
  // If response is already an array, return it (backward compatibility)
  if (Array.isArray(response)) {
    return response;
  }
  // If response has a data property, return that
  if (response && typeof response === 'object' && 'data' in response) {
    return response.data || [];
  }
  return [];
}

export function getErrorMessage(err: any): string {
  if (!err) return "An unknown error occurred";
  const message = err.message || String(err);
  
  try {
    const jsonStart = message.indexOf("{");
    if (jsonStart !== -1) {
      const jsonStr = message.substring(jsonStart);
      const parsed = JSON.parse(jsonStr);
      
      if (parsed.error && Array.isArray(parsed.error)) {
        return parsed.error.map((e: any) => {
          const field = e.path && e.path.length > 0 ? `${e.path.join(".")}: ` : "";
          return `${field}${e.message}`;
        }).join(", ");
      }
      
      if (parsed.error) {
        return typeof parsed.error === "string" ? parsed.error : JSON.stringify(parsed.error);
      }
      
      if (parsed.message) {
        return parsed.message;
      }
    }
  } catch (e) {
    // Fail silently
  }
  
  return message;
}
