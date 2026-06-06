export type Person = {
  name: string
  netWorth: number // in billions USD
  title: string
  country: string
  color: string // tailwind-ish hsl background tint for the avatar block
}

// Net worth values are approximate, in billions USD, for entertainment purposes.
export const people: Person[] = [
  { name: "Elon Musk", netWorth: 240, title: "Tesla & SpaceX", country: "United States", color: "oklch(0.55 0.16 25)" },
  { name: "Jeff Bezos", netWorth: 195, title: "Amazon Founder", country: "United States", color: "oklch(0.55 0.14 60)" },
  { name: "Bernard Arnault", netWorth: 185, title: "LVMH Chairman", country: "France", color: "oklch(0.5 0.12 320)" },
  { name: "Mark Zuckerberg", netWorth: 175, title: "Meta CEO", country: "United States", color: "oklch(0.5 0.13 250)" },
  { name: "Larry Ellison", netWorth: 160, title: "Oracle Founder", country: "United States", color: "oklch(0.5 0.12 200)" },
  { name: "Warren Buffett", netWorth: 140, title: "Berkshire Hathaway", country: "United States", color: "oklch(0.5 0.1 140)" },
  { name: "Bill Gates", netWorth: 130, title: "Microsoft Co-founder", country: "United States", color: "oklch(0.5 0.13 230)" },
  { name: "Larry Page", netWorth: 125, title: "Google Co-founder", country: "United States", color: "oklch(0.55 0.15 30)" },
  { name: "Sergey Brin", netWorth: 120, title: "Google Co-founder", country: "United States", color: "oklch(0.5 0.13 145)" },
  { name: "Steve Ballmer", netWorth: 115, title: "Former Microsoft CEO", country: "United States", color: "oklch(0.55 0.14 65)" },
  { name: "Mukesh Ambani", netWorth: 105, title: "Reliance Industries", country: "India", color: "oklch(0.5 0.13 290)" },
  { name: "Michael Bloomberg", netWorth: 95, title: "Bloomberg LP", country: "United States", color: "oklch(0.5 0.1 250)" },
  { name: "Gautam Adani", netWorth: 85, title: "Adani Group", country: "India", color: "oklch(0.5 0.14 40)" },
  { name: "Jensen Huang", netWorth: 80, title: "NVIDIA CEO", country: "United States", color: "oklch(0.5 0.13 150)" },
  { name: "Amancio Ortega", netWorth: 78, title: "Zara Founder", country: "Spain", color: "oklch(0.5 0.12 20)" },
  { name: "Carlos Slim", netWorth: 95, title: "América Móvil", country: "Mexico", color: "oklch(0.5 0.13 130)" },
  { name: "Francoise Bettencourt", netWorth: 90, title: "L'Oréal Heiress", country: "France", color: "oklch(0.55 0.1 350)" },
  { name: "Michael Dell", netWorth: 100, title: "Dell Technologies", country: "United States", color: "oklch(0.5 0.13 240)" },
  { name: "Rob Walton", netWorth: 75, title: "Walmart Heir", country: "United States", color: "oklch(0.5 0.13 215)" },
  { name: "Phil Knight", netWorth: 40, title: "Nike Co-founder", country: "United States", color: "oklch(0.5 0.14 30)" },
  { name: "Oprah Winfrey", netWorth: 3, title: "Media Mogul", country: "United States", color: "oklch(0.55 0.13 350)" },
  { name: "Kim Kardashian", netWorth: 1.7, title: "SKIMS Founder", country: "United States", color: "oklch(0.55 0.1 5)" },
  { name: "Taylor Swift", netWorth: 1.6, title: "Musician", country: "United States", color: "oklch(0.5 0.12 320)" },
  { name: "Rihanna", netWorth: 1.4, title: "Fenty Founder", country: "Barbados", color: "oklch(0.5 0.14 150)" },
  { name: "Jay-Z", netWorth: 2.5, title: "Rapper & Mogul", country: "United States", color: "oklch(0.45 0.05 250)" },
  { name: "Kylie Jenner", netWorth: 0.7, title: "Kylie Cosmetics", country: "United States", color: "oklch(0.55 0.11 350)" },
  { name: "Cristiano Ronaldo", netWorth: 1.4, title: "Footballer", country: "Portugal", color: "oklch(0.5 0.14 25)" },
  { name: "Lionel Messi", netWorth: 1.5, title: "Footballer", country: "Argentina", color: "oklch(0.55 0.12 230)" },
  { name: "LeBron James", netWorth: 1.2, title: "NBA Star", country: "United States", color: "oklch(0.5 0.14 60)" },
  { name: "Michael Jordan", netWorth: 3.5, title: "NBA Legend", country: "United States", color: "oklch(0.5 0.14 25)" },
  { name: "George Lucas", netWorth: 5.5, title: "Star Wars Creator", country: "United States", color: "oklch(0.5 0.1 250)" },
  { name: "Steven Spielberg", netWorth: 5, title: "Film Director", country: "United States", color: "oklch(0.5 0.1 200)" },
  { name: "James Dyson", netWorth: 12, title: "Dyson Founder", country: "United Kingdom", color: "oklch(0.5 0.13 180)" },
  { name: "Donald Trump", netWorth: 6, title: "Real Estate & Politics", country: "United States", color: "oklch(0.5 0.14 50)" },
  { name: "Richard Branson", netWorth: 3, title: "Virgin Group", country: "United Kingdom", color: "oklch(0.55 0.15 25)" },
  { name: "Jack Ma", netWorth: 25, title: "Alibaba Founder", country: "China", color: "oklch(0.5 0.13 40)" },
  { name: "Zhang Yiming", netWorth: 45, title: "ByteDance Founder", country: "China", color: "oklch(0.5 0.13 200)" },
  { name: "Ma Huateng", netWorth: 38, title: "Tencent Founder", country: "China", color: "oklch(0.5 0.13 150)" },
  { name: "Dietrich Mateschitz", netWorth: 35, title: "Red Bull Co-founder", country: "Austria", color: "oklch(0.5 0.14 30)" },
  { name: "Giovanni Ferrero", netWorth: 38, title: "Nutella & Ferrero", country: "Italy", color: "oklch(0.5 0.13 60)" },
]
