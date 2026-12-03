declare const console: { readonly error: (error: unknown) => void }

export const error = async (error: unknown): Promise<void> => {
  console.error(error)
}
