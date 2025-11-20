export interface Trend {
  keyword: string;
  summary: string;
  score: number; // Sentiment score
  tweets: string[];
}

export interface Recommendation {
  keyword: string;
  matchedMVPs: string[]; // MVP IDs
  reasoning: string;
}

export async function analyzeTrends(): Promise<Trend[]> {
  // const response = await openai.chat.completions.create({
  //   model: 'gpt-4',
  //   messages: [{ role: 'user', content: 'Analyze current trends on X (Twitter) and provide top 10 keywords with sentiment scores and summaries.' }],
  // });
  // Parse response to Trend[]
  // For demo, return mock
  return [
    { keyword: 'AI', summary: 'AI is booming', score: 0.8, tweets: ['Tweet1', 'Tweet2'] },
    { keyword: 'Tech', summary: 'Tech innovations', score: 0.7, tweets: [] },
    { keyword: 'Finance', summary: 'Market updates', score: 0.6, tweets: [] },
    { keyword: 'Health', summary: 'Health tips', score: 0.9, tweets: [] },
    { keyword: 'Education', summary: 'Learning trends', score: 0.5, tweets: [] },
    { keyword: 'E-commerce', summary: 'Online shopping', score: 0.4, tweets: [] },
    { keyword: 'Social', summary: 'Social media buzz', score: 0.3, tweets: [] },
    { keyword: 'Productivity', summary: 'Work efficiency', score: 0.8, tweets: [] },
    { keyword: 'Gaming', summary: 'Game releases', score: 0.7, tweets: [] },
    { keyword: 'AI2', summary: 'More AI', score: 0.9, tweets: [] },
  ];
}

export async function recommendMVPs(keyword: string): Promise<Recommendation> {
  // const response = await openai.chat.completions.create({
  //   model: 'gpt-4',
  //   messages: [{ role: 'user', content: `Recommend 3 MVPs from the list that match the keyword '${keyword}'. Provide reasoning.` }],
  // });
  // Parse to Recommendation
  return { keyword, matchedMVPs: ['1', '2', '3'], reasoning: `Recommended based on ${keyword}` };
}