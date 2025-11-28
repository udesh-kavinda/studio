const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function convertGroup(n: number): string {
    const result = [];
    if (n >= 100) {
        result.push(ones[Math.floor(n / 100)], 'hundred');
        n %= 100;
    }
    if (n >= 20) {
        result.push(tens[Math.floor(n / 10)]);
        n %= 10;
    } else if (n >= 10) {
        result.push(teens[n - 10]);
        n = 0;
    }
    if (n > 0) {
        result.push(ones[n]);
    }
    return result.filter(Boolean).join(' ');
}

function numberToWords(num: number): string {
    if (num === 0) return 'zero';

    const billions = Math.floor(num / 1_000_000_000);
    const millions = Math.floor((num % 1_000_000_000) / 1_000_000);
    const thousands = Math.floor((num % 1_000_000) / 1_000);
    const remainder = num % 1_000;

    const parts = [];
    if (billions > 0) parts.push(convertGroup(billions), 'billion');
    if (millions > 0) parts.push(convertGroup(millions), 'million');
    if (thousands > 0) parts.push(convertGroup(thousands), 'thousand');
    if (remainder > 0) parts.push(convertGroup(remainder));

    return parts.filter(Boolean).join(' ');
}

export function convertCurrencyToText(amountStr: string): string {
    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount < 0) {
        return 'Invalid amount';
    }
    if (amount > 999_999_999_999.99) {
        return 'Amount is too large to convert.';
    }

    const rupees = Math.floor(amount);
    const cents = Math.round((amount - rupees) * 100);

    const rupeeText = numberToWords(rupees);
    const centText = numberToWords(cents);

    let result = '';

    if (rupees > 0) {
        result += `${rupeeText.charAt(0).toUpperCase() + rupeeText.slice(1)} ${rupees === 1 ? 'rupee' : 'rupees'}`;
    }

    if (cents > 0) {
        if (rupees > 0) {
            result += ' and ';
        }
        result += `${centText.charAt(0).toUpperCase() + centText.slice(1)} ${cents === 1 ? 'cent' : 'cents'}`;
    }

    if (rupees === 0 && cents === 0) {
        return 'Zero rupees';
    }
    
    // Add "only" at the end.
    result += ' only';

    return result.trim();
}
