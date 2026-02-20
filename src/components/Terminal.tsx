import { useState, useRef, useEffect, useCallback } from "react";

interface TerminalLine {
  type: "input" | "output" | "ascii";
  content: string;
}

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "",
    "  about       - Who am I?",
    "  skills      - Technical skills",
    "  projects    - Things I've built",
    "  contact     - Get in touch",
    "  socials     - Social media links",
    "  clear       - Clear terminal",
    "  help        - Show this message",
  ],
  about: [
    "┌─────────────────────────────────────────┐",
    "│            ABOUT ME                     │",
    "├─────────────────────────────────────────┤",
    "│                                         │",
    "│  Hey! I'm a developer who loves         │",
    "│  building things for the web.           │",
    "│                                         │",
    "│  I enjoy solving complex problems       │",
    "│  and turning ideas into reality         │",
    "│  with clean, efficient code.            │",
    "│                                         │",
    "│  When I'm not coding, you'll find       │",
    "│  me exploring new technologies          │",
    "│  and contributing to open source.       │",
    "│                                         │",
    "└─────────────────────────────────────────┘",
  ],
  skills: [
    "TECHNICAL SKILLS",
    "════════════════════════════════════",
    "",
    "  Languages     │ TypeScript, JavaScript, Python",
    "  Frontend      │ React, Next.js, Tailwind CSS",
    "  Backend       │ Node.js, Express, PostgreSQL",
    "  Tools         │ Git, Docker, Linux, CI/CD",
    "  Cloud         │ AWS, Vercel, Supabase",
    "",
    "════════════════════════════════════",
  ],
  projects: [
    "PROJECTS",
    "────────────────────────────────────",
    "",
    "  [01] Project Alpha",
    "       A full-stack web application",
    "       Stack: React, Node.js, PostgreSQL",
    "",
    "  [02] Project Beta",
    "       CLI tool for developers",
    "       Stack: TypeScript, Node.js",
    "",
    "  [03] Project Gamma",
    "       Open source contribution",
    "       Stack: Python, FastAPI",
    "",
    "────────────────────────────────────",
    '  Type "contact" to discuss a project',
  ],
  contact: [
    "CONTACT",
    "────────────────────────────────────",
    "",
    "  Email    →  hello@example.com",
    "  GitHub   →  github.com/username",
    "  LinkedIn →  linkedin.com/in/username",
    "  Twitter  →  twitter.com/username",
    "",
    "────────────────────────────────────",
    "  Feel free to reach out!",
  ],
  socials: [
    "SOCIAL LINKS",
    "────────────────────────────────────",
    "",
    "  ► GitHub     github.com/username",
    "  ► LinkedIn   linkedin.com/in/username",
    "  ► Twitter    twitter.com/username",
    "  ► Dev.to     dev.to/username",
    "",
    "────────────────────────────────────",
  ],
};

const WELCOME_ART_FULL: string[] = [
  "╔══════════════════════════════════════════════════════╗",
  "║                                                      ║",
  "║   ██╗    ██╗███████╗██╗      ██████╗ ██████╗ ███╗   ███╗███████╗║",
  "║   ██║    ██║██╔════╝██║     ██╔════╝██╔═══██╗████╗ ████║██╔════╝║",
  "║   ██║ █╗ ██║█████╗  ██║     ██║     ██║   ██║██╔████╔██║█████╗  ║",
  "║   ██║███╗██║██╔══╝  ██║     ██║     ██║   ██║██║╚██╔╝██║██╔══╝  ║",
  "║   ╚███╔███╔╝███████╗███████╗╚██████╗╚██████╔╝██║ ╚═╝ ██║███████╗║",
  "║    ╚══╝╚══╝ ╚══════╝╚══════╝ ╚═════╝ ╚═════╝ ╚═╝     ╚═╝╚══════╝║",
  "║                                                      ║",
  "╚══════════════════════════════════════════════════════╝",
];

const WELCOME_ART_COMPACT: string[] = [
  "╔═══════════════════════╗",
  "║   W E L C O M E       ║",
  "╚═══════════════════════╝",
];

const WELCOME_MESSAGE: string[] = [
  "",
  '  Welcome to my terminal. Type "help" to get started.',
  "",
  "  guest@portfolio:~$ ▌",
  "",
];

const Terminal = () => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const welcomeArt = isMobile ? WELCOME_ART_COMPACT : WELCOME_ART_FULL;

  const [lines, setLines] = useState<TerminalLine[]>([
    ...welcomeArt.map((l) => ({ type: "ascii" as const, content: l })),
    ...WELCOME_MESSAGE.map((l) => ({ type: "output" as const, content: l })),
  ]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight);
    }
    // On mobile, ensure input stays visible when keyboard opens
    inputRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const handleCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();
      const newLines: TerminalLine[] = [
        ...lines,
        { type: "input", content: `guest@portfolio:~$ ${cmd}` },
      ];

      if (trimmed === "clear") {
        setLines([]);
        setInput("");
        return;
      }

      if (trimmed === "") {
        setLines(newLines);
        setInput("");
        return;
      }

      const output = COMMANDS[trimmed];
      if (output) {
        newLines.push(
          ...output.map((l) => ({ type: "output" as const, content: l }))
        );
        newLines.push({ type: "output", content: "" });
      } else {
        newLines.push({
          type: "output",
          content: `command not found: ${trimmed}. Type "help" for available commands.`,
        });
        newLines.push({ type: "output", content: "" });
      }

      setLines(newLines);
      setInput("");
      setCommandHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);
    },
    [lines]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <div
      className="relative w-full max-w-4xl mx-auto h-[100dvh] sm:h-[80vh] bg-background border border-border box-glow animate-flicker overflow-hidden"
      onClick={focusInput}
    >
      {/* CRT scanline overlay */}
      <div className="absolute inset-0 crt-overlay z-10" />

      {/* Scanline animation */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="w-full h-1 bg-foreground/5 animate-scanline" />
      </div>

      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2 bg-secondary border-b border-border">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-destructive/60" />
          <span className="w-3 h-3 rounded-full bg-accent/40" />
          <span className="w-3 h-3 rounded-full bg-primary/40" />
        </div>
        <span className="text-xs text-muted-foreground ml-2">
          guest@portfolio — bash
        </span>
      </div>

      {/* Terminal content */}
      <div
        ref={scrollRef}
        className="h-[calc(100%-2.5rem)] overflow-y-auto p-2 sm:p-4 font-mono text-xs sm:text-sm leading-relaxed"
      >
        {lines.map((line, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap break-all ${
              line.type === "input"
                ? "text-primary text-glow"
                : line.type === "ascii"
                ? "text-accent text-glow text-[10px] sm:text-sm leading-tight"
                : "text-foreground"
            }`}
          >
            {line.content || "\u00A0"}
          </div>
        ))}

        {/* Input line */}
        <div className="flex items-center text-glow">
          <span className="text-primary mr-1">guest@portfolio:~$</span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent text-foreground outline-none caret-transparent font-mono text-base sm:text-sm"
              autoFocus
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
            {/* Custom cursor */}
            <span
              className="absolute top-0 pointer-events-none text-primary animate-blink"
              style={{ left: `${input.length}ch` }}
            >
              ▌
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
