import Reveal from '../ui/Reveal';

export default function PageWrapper({ children }) {
  return (
    <Reveal immediate className="min-h-full">
      {children}
    </Reveal>
  );
}
