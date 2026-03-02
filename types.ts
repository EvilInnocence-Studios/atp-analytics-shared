export interface IAnalyticsEvent {
    id: string;

    // Request basics
    url: string;
    host: string;
    referrer?: string;

    // Browser Details
    userAgent?: string;
    browserName?: string;
    browserVersion?: string;
    os?: string;

    // Geolocation
    ipAddress?: string;
    geoCountry?: string;
    geoRegion?: string;
    geoCity?: string;

    // Screen Details
    screenWidth?: number;
    screenHeight?: number;

    // Timestamps
    timestamp: Date;
}

export type NewAnalyticsEvent = Omit<IAnalyticsEvent, "id" | "timestamp" | "geoCountry" | "geoRegion" | "geoCity" | "browserName" | "browserVersion" | "os">;

export type AnalyticsDimension = 'day' | 'week' | 'month' | 'dayOfWeek' | 'timeOfDay' | 'country' | 'page' | 'referrer';

export interface AnalyticsOptions {
    dimension: AnalyticsDimension;
    startDate?: string;
    endDate?: string;
}

export interface AggregateResult {
    label: string | number;
    views: number;
    uniqueUsers: number;
}
