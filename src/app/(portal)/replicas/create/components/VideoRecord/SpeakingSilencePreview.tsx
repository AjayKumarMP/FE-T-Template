export const SpeakingSilencePreview = ({
  isTraining,
}: {
  isTraining: boolean;
}) => {
  return isTraining ? (
    <div className="absolute left-4 top-4 flex items-center gap-1.5">
      <div className="flex min-w-33 items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs font-semibold text-foreground">
        <div className="flex size-4 items-center justify-center rounded-full bg-progress text-xs font-semibold text-secondary-foreground">
          1
        </div>
        <span>Speaking:</span>
        00:00
      </div>

      <div className="flex min-w-29 items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs font-semibold text-foreground">
        <div className="flex size-4 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
          2
        </div>
        <span>Silent:</span>
        00:00
      </div>
    </div>
  ) : (
    <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-md bg-white/25 p-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
      Preview
    </div>
  );
};
