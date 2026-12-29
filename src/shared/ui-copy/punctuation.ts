// GPL-3.0-only with additional permission under section 7. See LICENSES/StarBench-Plugin-Exception-1.0.txt.
// Punctuation around unmodified names, paths, and service replies.
export const punctuation = [
  ['、', '、', ', '],
  ['。', '。', '.'],
  // One sentence after another: in English with a space between them.
  ['{0}{1}', '{0}{1}', '{0} {1}'],
  ['「{0}」', '「{0}」', '“{0}”'],
  ['（{0}）', '（{0}）', ' ({0})'],
  ['{0}（{1}）', '{0}（{1}）', '{0} ({1})'],
  ['{0}：{1}', '{0}：{1}', '{0}: {1}'],
  ['{0}（{1}）{2}，{3}', '{0}（{1}）{2}，{3}', '{0} ({1}): {2}. {3}'],
  ['Skills：{0}', 'Skills：{0}', 'Skills: {0}']
] as const
