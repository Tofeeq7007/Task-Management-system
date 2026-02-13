import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { CheckCircle2, Clock, AlertCircle, TrendingUp, Calendar, Zap } from 'lucide-react'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardHome,
})

function DashboardHome() {
  const { user } = useRouteContext({ from: "__root__" });
  // Sample stats data
  const stats = [
    { icon: CheckCircle2, label: 'Completed Tasks', value: '24', color: 'text-green-400', bgColor: 'bg-green-400/10' },
    { icon: Clock, label: 'Pending Tasks', value: '8', color: 'text-amber-400', bgColor: 'bg-amber-400/10' },
    { icon: AlertCircle, label: 'Overdue Tasks', value: '3', color: 'text-red-400', bgColor: 'bg-red-400/10' },
    { icon: TrendingUp, label: 'Productivity', value: '87%', color: 'text-blue-400', bgColor: 'bg-blue-400/10' },
  ]

  const recentTasks = [
    { id: 1, title: 'Complete project documentation', status: 'pending', priority: 'high', dueDate: '2026-01-20' },
    { id: 2, title: 'Review pull requests', status: 'in-progress', priority: 'medium', dueDate: '2026-01-19' },
    { id: 3, title: 'Update database schema', status: 'pending', priority: 'high', dueDate: '2026-01-21' },
    { id: 4, title: 'Fix login bug', status: 'completed', priority: 'high', dueDate: '2026-01-18' },
  ]

  const upcomingDeadlines = [
    { title: 'Project Submission', date: '2026-01-20', daysLeft: 2 },
    { title: 'Team Meeting', date: '2026-01-19', daysLeft: 1 },
    { title: 'Code Review', date: '2026-01-22', daysLeft: 4 },
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-black to-slate-900 p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-slate-400">Here's what's happening with your tasks today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6 hover:border-amber-400/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Tasks */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                Recent Tasks
              </h2>
              <a href="#" className="text-amber-400 hover:text-amber-300 text-sm font-medium">View All</a>
            </div>

            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors border border-slate-600/30"
                >
                  <div className="flex-1">
                    <p className="text-white font-medium">{task.title}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className={`text-xs px-2 py-1 rounded font-medium ${
                        task.status === 'completed' ? 'bg-green-400/20 text-green-300' :
                        task.status === 'in-progress' ? 'bg-blue-400/20 text-blue-300' :
                        'bg-slate-600 text-slate-300'
                      }`}>
                        {task.status}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded font-medium ${
                        task.priority === 'high' ? 'bg-red-400/20 text-red-300' :
                        'bg-amber-400/20 text-amber-300'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-slate-400 text-sm">{task.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Upcoming & Quick Actions */}
        <div className="space-y-6">
          {/* Upcoming Deadlines */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              Upcoming
            </h3>
            <div className="space-y-3">
              {upcomingDeadlines.map((deadline, idx) => (
                <div key={idx} className="p-3 bg-slate-700/30 rounded-lg border border-amber-400/20">
                  <p className="text-white text-sm font-medium">{deadline.title}</p>
                  <p className="text-amber-400 text-xs mt-1 font-semibold">
                    {deadline.daysLeft} day{deadline.daysLeft !== 1 ? 's' : ''} left
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="w-full py-2 px-4 bg-amber-400/20 hover:bg-amber-400/30 text-amber-400 rounded-lg font-medium transition-colors border border-amber-400/30">
                + New Task
              </button>
              <button className="w-full py-2 px-4 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg font-medium transition-colors border border-blue-500/30">
                View Calendar
              </button>
              <button className="w-full py-2 px-4 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition-colors border border-slate-600/50">
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
