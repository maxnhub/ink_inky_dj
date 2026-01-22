<template>
    <NuxtLink :to="`/events/${event.id}`" class="event-card-link">
      <div class="card event-card">
        <div class="event-image-container">
          <img :src="event.image" :alt="event.title" class="event-image" />
          <div class="event-date">{{ event.date }}</div>
        </div>
        <div class="event-content">
          <h3 class="event-title">{{ event.title }}</h3>
          <p class="event-location">{{ event.location }}</p>
          <p class="event-description">{{ event.description }}</p>
          <div class="event-tags">
            <span v-for="tag in event.tags" :key="tag" class="event-tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </NuxtLink>
  </template>
  
  <script>
  export default {
    name: 'EventCard',
    props: {
      event: {
        type: Object,
        required: true
      }
    }
  }
  </script>
  
  <style scoped>
  .event-card-link {
    text-decoration: none;
    color: inherit;
  }
  
  .event-card {
    padding: 0;
    overflow: hidden;
  }
  
  .event-image-container {
    position: relative;
    height: 200px;
    overflow: hidden;
  }
  
  .event-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  .event-card:hover .event-image {
    transform: scale(1.1);
  }
  
  .event-date {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(0, 212, 255, 0.9);
    color: var(--dark-space);
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 600;
  }
  
  .event-content {
    padding: 20px;
  }
  
  .event-title {
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--electric-blue);
    margin-bottom: 8px;
  }
  
  .event-location {
    color: var(--neon-pink);
    font-weight: 600;
    margin-bottom: 12px;
  }
  
  .event-description {
    color: var(--cosmic-silver);
    margin-bottom: 15px;
    line-height: 1.5;
  }
  
  .event-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  
  .event-tag {
    background: rgba(109, 40, 217, 0.2);
    color: var(--cosmic-silver);
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    border: 1px solid var(--galaxy-purple);
  }
  </style>