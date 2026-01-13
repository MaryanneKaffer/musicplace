import { useState } from 'react'

function App() {
  return (
    <>
      <div className='h-[500px] w-[400px] border-2 border-white bg-gray-300'>
        <div className='border-b-2 border-b-white h-10 bg-gradient-to-r from-blue-800 to-blue-900/10'>
        </div>
        <div className='h-full'>
          <iframe
            title="Spotify Embed: Recommendation Playlist "
            src={`https://open.spotify.com/embed/playlist/7d0GUS8C0hM6bjZYKjUG7e?utm_source=generator&theme=0`}
            width="100%"
            height="100%"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>

    </>
  )
}

export default App
