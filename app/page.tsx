import { Separator } from "@/components/ui/separator"

export default function Page() {
  return (
    <div className="flex min-h-svh items-start justify-center p-8">
      <div className="flex w-full max-w-lg flex-col gap-8 pt-16">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-medium">Your project is ready.</h1>
          <p className="text-sm text-muted-foreground">
            This is where your app will live. Tell the AI what you want to
            build and it will write the code for you. You do not need to know
            how to code.
          </p>
          <a
            href="https://github.com/neuroskills-vibe-team/vibe-code-starter/blob/master/README.md"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs underline underline-offset-2 text-muted-foreground hover:text-foreground"
          >
            Read the guide for tips, troubleshooting, and more.
          </a>
        </div>

        <Separator />

        <p className="text-xs text-muted-foreground">
          Press <kbd className="rounded border border-border px-1 py-0.5 font-mono text-xs">Ctrl+Shift+L</kbd> to toggle dark mode.
          Delete this page and start fresh whenever you are ready.
        </p>
      </div>
    </div>
  )
}
