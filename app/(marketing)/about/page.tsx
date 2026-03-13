'use client';

import { motion } from 'framer-motion';
import { MarketingLayout } from '@/components/layouts/MarketingLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Target, Users, Code2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <MarketingLayout>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-bold text-slate-900 mb-6 text-center">
              About This Platform ❤️
            </h1>

            {/* Personal Message */}
            <Card className="mb-8 border-2 border-pink-200 bg-pink-50">
              <CardHeader>
                <CardTitle className="text-2xl">A Special Project</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-slate-700">
                <p>
                  This learning platform was created as a gift for someone very special who is beginning her programming journey. 
                </p>
                <p>
                  If you&apos;re using this platform, it means someone cares about your learning and success. They believe in you and want to help you build a strong foundation in programming.
                </p>
                <p>
                  <strong>Remember:</strong> Every expert was once a beginner. You&apos;re exactly where you need to be.
                </p>
              </CardContent>
            </Card>

            {/* Platform Goals */}
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Mission 🎯</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {[
                {
                  icon: Target,
                  title: 'Make Learning Accessible',
                  description: 'Create a completely free resource where anyone can learn Python from zero knowledge.',
                },
                {
                  icon: Heart,
                  title: 'Build Confidence',
                  description: 'Use friendly language and real projects to build your confidence as a programmer.',
                },
                {
                  icon: Code2,
                  title: 'Practical Skills',
                  description: 'Focus on practical skills you can use immediately, not just theory.',
                },
                {
                  icon: Users,
                  title: 'Supportive Community',
                  description: 'Provide resources and guidance from a supportive community of learners.',
                },
              ].map((goal, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card>
                    <CardHeader>
                      <goal.icon className="w-8 h-8 text-blue-600 mb-2" />
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600">{goal.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Why This Approach */}
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Why This Approach? 💡</h2>
            <Card className="mb-12">
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">✨ Beginner-Friendly</h3>
                  <p className="text-slate-600">
                    No jargon. No overwhelming complexity. Just clear explanations and hands-on examples.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">🎯 Structured Path</h3>
                  <p className="text-slate-600">
                    A 30-day roadmap that takes you through foundations, basics, logic, and finally real projects.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">🚀 Project-Based</h3>
                  <p className="text-slate-600">
                    Build actual programs. Having something to show motivates you to keep learning.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">💪 Empowering</h3>
                  <p className="text-slate-600">
                    We believe beginners are future tech leaders. This platform is designed with that potential in mind.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Key Statistics */}
            <h2 className="text-2xl font-bold text-slate-900 mb-6">What You Get 📦</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { number: '5+', label: 'Foundation Lessons' },
                { number: '30', label: 'Day Roadmap' },
                { number: '20+', label: 'Topics Covered' },
                { number: '4', label: 'Beginner Projects' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div className="text-3xl font-bold text-blue-600 mb-1">{stat.number}</div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack */}
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Built With 🛠️</h2>
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                  {[
                    'Next.js 14',
                    'TypeScript',
                    'React',
                    'Tailwind CSS',
                    'Framer Motion',
                    'Jotai (State)',
                  ].map((tech) => (
                    <div key={tech} className="p-3 bg-slate-100 rounded">
                      <p className="font-semibold text-slate-800">{tech}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Final Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mt-12 p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-center"
            >
              <h3 className="text-xl font-bold mb-3">Keep Going! 🚀</h3>
              <p>
                Learning to code is a marathon, not a sprint. Celebrate small wins, don&apos;t be afraid to make mistakes, 
                and remember: every line of code you write makes you a better programmer.
              </p>
              <p className="mt-3 text-sm opacity-90">You&apos;ve got this! 💪</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MarketingLayout>
  );
}
