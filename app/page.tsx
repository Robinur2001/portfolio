import Portfolio from "./portfolio";
import { LanguageProvider } from "./language";
import IntroLoader from "./intro-loader";
import ThemeProvider from "./theme";
export default function Home() { return <IntroLoader><LanguageProvider><ThemeProvider><Portfolio /></ThemeProvider></LanguageProvider></IntroLoader>; }
