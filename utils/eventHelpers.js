// utils/eventHelpers.js
import { eventsData } from '~/data/events.js'

// Функция для получения всех событий (для страницы /events)
export const getAllEvents = () => {
  return Object.values(eventsData).map(event => ({
    id: event.id,
    title: event.title,
    date: event.date,
    location: event.location,
    description: event.description,
    image: event.image,
    tags: event.tags
  }))
}

// Функция для получения события по ID
export const getEventById = (id) => {
    console.log('🔍 Searching for event ID:', id)
    console.log('📋 Available IDs:', Object.keys(eventsData))
    const event = eventsData[id]
    console.log('✅ Found event:', event ? event.title : 'NOT FOUND')
    return event || null
  }

// Функция для получения последних событий
export const getRecentEvents = (limit = 4) => {
  const allEvents = getAllEvents()
  return allEvents.slice(0, limit)
}

// Функция для поиска событий по тегам
export const getEventsByTags = (tags = []) => {
  if (tags.length === 0) return getAllEvents()
  
  return getAllEvents().filter(event => 
    tags.some(tag => event.tags.includes(tag))
  )
}

// Функция для получения уникальных тегов из всех событий
export const getAllUniqueTags = () => {
  const allTags = getAllEvents().flatMap(event => event.tags)
  return [...new Set(allTags)]
}