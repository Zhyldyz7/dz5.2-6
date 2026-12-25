import { useGetArticles } from '../api/generated'

export function ArticlesList() {
  const { data, isLoading, isError, error } = useGetArticles()

  if (isLoading) {
    return <p>Загрузка...</p>
  }

  if (isError) {
    return <p className="error">Не удалось загрузить статьи: {error.message}</p>
  }

  const articles = data?.data ?? []

  if (articles.length === 0) {
    return <p>Статей пока нет</p>
  }

  return (
    <ul className="articles">
      {articles.map((article) => (
        <li key={article.id} className="article">
          <h2>{article.title}</h2>
          <p>{article.content}</p>
          <div className="tags">
            {article.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}
