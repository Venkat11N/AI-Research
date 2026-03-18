export const searchWeb = async (query: string) => {
  const res = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body:JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query: query,
      search_depth:"basic",
      include_answer: true
    })
  });

  const data = await res.json();

  return data.results.map((r: any) => ({
    title: r.title,
    content:r.content,
    url:r.url
  }))
};