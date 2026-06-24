import { useState, useEffect } from "react"
import { getActivities } from "./api/activities"
import type { Activity, Tag } from "./types/activity"

const TAGS: Tag[] = ["go", "eat", "do"]

export default function App() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [activeTag, setActiveTag] = useState<Tag | undefined>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    getActivities(activeTag)
      .then(setActivities)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [activeTag])

  return (
    <div>
      <h1>🌩️ BKK must go/do/eat</h1>

      <div>
        {TAGS.map(tag => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? undefined : tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <ul>
        {activities.map(activity => (
          <li key={activity.id}>
            <strong>{activity.name}</strong>
            <span>{activity.tags.join(", ")}</span>
            {activity.description && <p>{activity.description}</p>}
            {activity.link && <a href={activity.link} target="_blank" rel="noreferrer">map →</a>}
            {activity.image_urls.map((url, i) => (
              <img key={i} src={url} alt={activity.name} width={200} />
            ))}
          </li>
        ))}
      </ul>
    </div>
  )
}