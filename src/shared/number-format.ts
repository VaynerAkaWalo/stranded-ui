export function formatNumber(value: number | undefined | null): string {
    if (value === undefined || value === null) {
        return "0";
    }

    return new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 1,
    }).format(value);
}

