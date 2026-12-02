export function textRuns(line: string) {
  return line.match(/\s+|\S+/gu) ?? [];
}

export function keywordFor(word: string) {
  return word.replace(/^\p{P}+|\p{P}+$/gu, "").normalize("NFC").toLowerCase();
}

export function splitQuestion(text: string, questionMark: boolean) {
  if (!questionMark) return { body: text, mark: "" };
  return { body: text.trimEnd().replace(/\?$/u, ""), mark: "?" };
}
