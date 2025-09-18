import Navigation from "@/components/Navigation";

export default function RewardsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation currentPage="/rewards" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-4 md:py-6 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-4 md:py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Kulecta Rewards Program</h1>
          <p className="mt-2 text-sm md:text-base text-gray-600">Earn blockchain-verified points for sustainable waste management</p>
        </div>

        {/* User Points Overview */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg shadow-lg p-6 md:p-8 mb-6 md:mb-8 text-white">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl md:text-2xl font-bold mb-2">Your KulecPoints Balance</h2>
              <p className="text-2xl md:text-3xl font-bold">2,847 KP</p>
              <p className="text-green-100 mt-1 text-sm">Verified on blockchain</p>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full p-3 md:p-4 mb-2 inline-block">
                <svg className="w-8 h-8 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <p className="text-base md:text-lg font-semibold">Gold Status</p>
            </div>
          </div>
        </div>

        {/* Status Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700">Bronze</h3>
            <p className="text-sm text-gray-500">0 - 499 KP</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.720c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700">Silver</h3>
            <p className="text-sm text-gray-500">500 - 1,499 KP</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 text-center border-2 border-yellow-400">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.720c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="font-semibold text-yellow-700">Gold (Current)</h3>
            <p className="text-sm text-yellow-600">1,500 - 4,999 KP</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.720c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="font-semibold text-purple-700">Platinum</h3>
            <p className="text-sm text-purple-600">5,000+ KP</p>
          </div>
        </div>

        {/* Redeem Points */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Available Rewards */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Redeem KulecPoints</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">GCash Credit</p>
                      <p className="text-sm text-gray-600">₱100 mobile credit</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">500 KP</p>
                    <button className="text-sm text-green-600 hover:text-green-700">Redeem</button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">Local Merchant Voucher</p>
                      <p className="text-sm text-gray-600">₱200 discount at partner stores</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">800 KP</p>
                    <button className="text-sm text-green-600 hover:text-green-700">Redeem</button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">Government Service Fee</p>
                      <p className="text-sm text-gray-600">Barangay clearance payment</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">300 KP</p>
                    <button className="text-sm text-green-600 hover:text-green-700">Redeem</button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">School Supplies</p>
                      <p className="text-sm text-gray-600">Educational materials for students</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">1,200 KP</p>
                    <button className="text-sm text-green-600 hover:text-green-700">Redeem</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">+50 KP earned</p>
                    <p className="text-xs text-gray-500">Proper waste segregation - Recyclables</p>
                  </div>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">+25 KP earned</p>
                    <p className="text-xs text-gray-500">Community composting participation</p>
                  </div>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-3"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">-500 KP redeemed</p>
                    <p className="text-xs text-gray-500">GCash credit ₱100</p>
                  </div>
                  <p className="text-xs text-gray-500">3 days ago</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">+100 KP bonus</p>
                    <p className="text-xs text-gray-500">Weekly challenge completed</p>
                  </div>
                  <p className="text-xs text-gray-500">1 week ago</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Gold status achieved!</p>
                    <p className="text-xs text-gray-500">Reached 1,500 KulecPoints</p>
                  </div>
                  <p className="text-xs text-gray-500">2 weeks ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Community Challenges */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Community Challenges</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-green-200 rounded-lg p-4 bg-green-50">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-green-800">Barangay Recycling Challenge</h4>
                  <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">Active</span>
                </div>
                <p className="text-sm text-green-700 mb-3">Collect 100kg of recyclables this month</p>
                <div className="w-full bg-green-200 rounded-full h-2 mb-2">
                  <div className="bg-green-600 h-2 rounded-full w-3/4"></div>
                </div>
                <p className="text-xs text-green-600">75kg collected • 25kg to go</p>
                <p className="text-sm font-medium text-green-800 mt-2">Reward: 500 KP + Gold Badge</p>
              </div>

              <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-blue-800">Composting Champions</h4>
                  <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">5 days left</span>
                </div>
                <p className="text-sm text-blue-700 mb-3">Participate in community composting 10 times</p>
                <div className="w-full bg-blue-200 rounded-full h-2 mb-2">
                  <div className="bg-blue-600 h-2 rounded-full w-1/2"></div>
                </div>
                <p className="text-xs text-blue-600">5 sessions completed • 5 to go</p>
                <p className="text-sm font-medium text-blue-800 mt-2">Reward: 300 KP + Eco Warrior Badge</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
