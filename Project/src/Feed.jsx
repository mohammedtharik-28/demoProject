import React from 'react'
import girl from './assets/girl.avif'
import image from './assets/images.jpeg'

function Feed() {
  return (
    <div>
    <div className='feed-info d-flex flex-column flex-md-row justify-content-between m-5 text-center text-md-start'>
        <div className='feed-info-top'>
            <span>Trending on Framer</span>
            <h1 >Launch, Grow & Scale Without the Chaos</h1>
            <p>Your all-in-one AI assistant for organizing tasks, collaborating in real-time, and turning chaos into clarity - build for fast-moving SaaS teams.</p>
            <div className='d-flex flex-column flex-md-row gap-3 m-2'>
                <button>Try For Free</button>
                <button>Request a Demo</button>
            </div>
        </div>
        <div className='feed-image-container'>
            <img className="feed-image" src={girl} alt="" />
            <div className='overlay-text'>
                <p>⭐⭐⭐⭐⭐</p>
                <p>"There's power in a single platform where you can do all your work. Notion is that single place".</p>
            </div>
        </div>
    </div>
    <div className='feed-scroll-info'>
        <h1>Your AI-Powered Workspace for Everything</h1>
        <img className="feed-scroll-image" src={image} alt="" />
    </div>
    </div>
  )
}

export default Feed