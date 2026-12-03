export class MutationQueue {
  private tail: Promise<void> = Promise.resolve();

  public run<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.tail.then(operation, operation);
    this.tail = result.then(
      () => undefined,
      () => undefined
    );
    return result;
  }

  public queued(): Promise<void> {
    return this.tail;
  }
}

export async function whenQueuesSettled(
  snapshot: () => ReadonlyArray<Promise<void> | undefined>
): Promise<void> {
  for (;;) {
    const before = snapshot();
    await Promise.all(before.map((queue) => queue ?? Promise.resolve()));
    const after = snapshot();
    if (
      before.length === after.length &&
      before.every((queue, index) => queue === after[index])
    ) {
      break;
    }
  }
  await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
}
