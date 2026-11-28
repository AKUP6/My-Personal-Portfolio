import React from 'react'
import yarty from '../../images/yarty.png'
import maestro from '../../images/maestro.gif'
import yaleMeals from '../../images/yalemeals.jpg'
import mnistAccuracy from '../../images/mnist_accuracy.png'

const projects = [
  {
    title: 'Yarty (iOS App)',
    image: yarty,
    description:
      "A real-time social heatmap for Yale students: see where people are gathering, discover events, and set smart alerts, with location always anonymized. I built most of the React Native front end, including the clustered event map, navigation, and party listing cards, plus guest lists with Gmail-style live user search, all synced to Supabase. Shipped to the App Store with seed funding from Yale's Tsai CITY.",
    repo: 'https://www.yarty.app/',
    repoLabel: 'Visit Site'
  },
  {
    title: 'Maestro: AI Composition Companion',
    image: maestro,
    description:
      "An AI companion for MuseScore that turns a text request or a hummed melody into notes on your score in about 15 seconds. On a 3-person team, I co-designed the architecture, where two intermediate languages relay the score to an LLM and its edits back to MuseScore, and built the PyQt6 chat interface. 3rd place, YHack Entertainment Track.",
    repo: 'https://github.com/TidalTunes/Maestro',
    demo: 'https://devpost.com/software/maestro-ef7jbn',
    demoLabel: 'Devpost'
  },
  {
    title: 'YaleMeals (iOS App)',
    image: yaleMeals,
    description:
      "An iOS app giving Yale's 6,700+ undergrads real-time dining menus and community ratings across all 14 residential colleges, Slifka, and Commons. On the 7-person Yale Computer Society team, I connected the dining map to tappable cards that open each hall's page and built the app's home-screen widgets.",
    repo: 'https://apps.apple.com/us/app/yalemeals/id6755962674',
    repoLabel: 'View on App Store'
  },
  {
    title: 'MNIST Digit Recognition with Kernel Smoothing',
    image: mnistAccuracy,
    description:
      "A handwritten digit classifier built from scratch in NumPy with no backprop: frozen random ReLU features feed a Gaussian (Nadaraya-Watson) kernel smoother. I tuned the bandwidth with leave-one-out cross-validation on all 60K training images, reaching 93% accuracy on the 10K test set.",
    repo: 'https://github.com/AKUP6/MNIST_Predictor_Kernel_Smoothing',
    demo: 'https://youtu.be/q4gfm7ERARw'
  }
]

export default function Projects() {
  return (
    <section className="section projects-section">
      <div className="container">
        <h2 className="section-title light">Projects</h2>
        <div className="projects-grid">
          {projects.map((p, idx) => (
            <article key={idx} className="project-card">
              <div className="project-media">
                <img src={p.image} alt={`${p.title} preview`} />
              </div>
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="project-actions">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer">
                      <button className="btn">{p.repoLabel || 'View Code'}</button>
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      <button className="btn">{p.demoLabel || 'Watch Demo'}</button>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


