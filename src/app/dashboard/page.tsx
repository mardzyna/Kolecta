import Navigation from "@/components/Navigation";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation currentPage="/dashboard" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-4 md:py-6 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-4 md:py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Waste Management Dashboard</h1>
          <p className="mt-2 text-sm md:text-base text-gray-600">Real-time insights for Butuan City waste management</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-3 md:p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-green-100 rounded-md flex items-center justify-center">
                    <svg className="w-3 h-3 md:w-5 md:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3 md:ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-xs md:text-sm font-medium text-gray-500 truncate">Collections Today</dt>
                    <dd className="text-base md:text-lg font-medium text-gray-900">127</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-3 md:p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-100 rounded-md flex items-center justify-center">
                    <svg className="w-3 h-3 md:w-5 md:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3 md:ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-xs md:text-sm font-medium text-gray-500 truncate">Waste Diverted</dt>
                    <dd className="text-base md:text-lg font-medium text-gray-900">15.3 tons</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-3 md:p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-yellow-100 rounded-md flex items-center justify-center">
                    <svg className="w-3 h-3 md:w-5 md:h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3 md:ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-xs md:text-sm font-medium text-gray-500 truncate">Points Awarded</dt>
                    <dd className="text-base md:text-lg font-medium text-gray-900">2,847</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-3 md:p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-100 rounded-md flex items-center justify-center">
                    <svg className="w-3 h-3 md:w-5 md:h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3 md:ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-xs md:text-sm font-medium text-gray-500 truncate">Active Users</dt>
                    <dd className="text-base md:text-lg font-medium text-gray-900">1,234</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-4 md:px-6 md:py-5">
            <h3 className="text-base md:text-lg leading-6 font-medium text-gray-900 mb-4">Recent Collections</h3>
            <div className="flow-root">
              <ul className="-mb-4 md:-mb-8">
                <li>
                  <div className="relative pb-4 md:pb-8">
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-green-500 flex items-center justify-center ring-4 md:ring-8 ring-white">
                          <svg className="h-3 w-3 md:h-5 md:w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5 md:pt-1.5">
                        <div className="flex flex-col md:flex-row md:justify-between md:space-x-4">
                          <div>
                            <p className="text-xs md:text-sm text-gray-500">Collection completed in <span className="font-medium text-gray-900">Barangay San Vicente</span></p>
                          </div>
                          <div className="text-left md:text-right text-xs md:text-sm text-gray-500 mt-1 md:mt-0">
                            <time>2 hours ago</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="relative pb-4 md:pb-8">
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-blue-500 flex items-center justify-center ring-4 md:ring-8 ring-white">
                          <svg className="h-3 w-3 md:h-5 md:w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5 md:pt-1.5">
                        <div className="flex flex-col md:flex-row md:justify-between md:space-x-4">
                          <div>
                            <p className="text-xs md:text-sm text-gray-500">Route optimized for <span className="font-medium text-gray-900">Zone 3 Collections</span></p>
                          </div>
                          <div className="text-left md:text-right text-xs md:text-sm text-gray-500 mt-1 md:mt-0">
                            <time>4 hours ago</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
