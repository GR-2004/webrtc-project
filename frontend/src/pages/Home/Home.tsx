import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'

const Home = () => {
  const navigate = useNavigate()

  const features = [
    {
      title: 'Create & join rooms',
      description:
        'Start your own voice room or discover and join public rooms to connect with others in real time.',
    },
    {
      title: 'Public & private rooms',
      description:
        'Host open conversations anyone can join, or create private rooms and invite people with a link.',
    },
    {
      title: 'Listeners & speakers',
      description:
        'Join as a listener to hear the conversation, or get promoted to speaker and join the discussion with your mic.',
    },
    {
      title: 'Secure real-time audio',
      description:
        'Voice is delivered over secure, low-latency connections so conversations feel natural and private.',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight mb-6">
            Welcome to VibeVault
          </h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
            Real-time voice rooms where you create, join, and share conversations
            with friends and the community.
          </p>
          <Button onClick={() => navigate('/rooms')}>Get Started</Button>
        </div>
      </section>

      {/* Platform description */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-24 md:py-28 bg-bg-secondary/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-text-primary mb-8">
            What is VibeVault?
          </h2>
          <p className="text-text-secondary leading-relaxed text-base md:text-lg">
            VibeVault is a real-time audio communication platform. Create or join
            rooms for secure voice conversations, participate as a listener or
            speaker, and connect in both public and private spaces—all designed
            for seamless, low-latency voice with your friends and community.
          </p>
        </div>
      </section>

      {/* Features section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-text-primary text-center mb-16">
            Why VibeVault
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
            {features.map((feature, i) => (
              <div
                key={i}
                className="rounded-2xl bg-bg-secondary border border-hr/60 p-8 md:p-10 text-left hover:border-hr transition-colors"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-24 md:py-28 bg-bg-secondary/50 border-t border-hr/40">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-text-secondary mb-8 text-base md:text-lg">
            Ready to start or join a conversation?
          </p>
          <Button onClick={() => navigate('/rooms')}>Get Started</Button>
        </div>
      </section>
    </div>
  )
}

export default Home
