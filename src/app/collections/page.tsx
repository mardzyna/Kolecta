import Navigation from "@/components/Navigation";

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation currentPage="/collections" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-4 md:py-6 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-4 md:py-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Smart Collection System</h1>
              <p className="mt-2 text-sm md:text-base text-gray-600">AI-powered route optimization for efficient waste collection</p>
            </div>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm md:text-base">
              Schedule Collection
            </button>
          </div>
        </div>

        {/* Route Map Placeholder */}
        <div className="bg-white rounded-lg shadow mb-6 md:mb-8 p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-semibold mb-4">Real-time Collection Routes</h2>
          <div className="bg-gray-100 rounded-lg h-64 md:h-96 flex items-center justify-center">
            <div className="text-center px-4">
              <svg className="mx-auto h-8 w-8 md:h-12 md:w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M34 40h10v-4a6 6 0 00-10.712-3.714M34 40H14m20 0v-4M14 40H4v-4a6 6 0 0110.712-3.714M14 40v-4m0 0a4 4 0 018 0v4m0-4a4 4 0 018 0v4" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">Interactive Map</h3>
              <p className="mt-1 text-xs md:text-sm text-gray-500">Real-time vehicle tracking and route optimization will be displayed here</p>
            </div>
          </div>
        </div>

        {/* Collection Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Active Collections */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-4 md:px-6 py-4 border-b border-gray-200">
              <h3 className="text-base md:text-lg font-medium text-gray-900">Active Collections</h3>
            </div>
            <div className="p-4 md:p-6">
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center justify-between p-3 md:p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-2 md:mr-3 flex-shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm md:text-base font-medium truncate">Truck #001 - Zone A</p>
                      <p className="text-xs md:text-sm text-gray-600">Barangay San Vicente</p>
                    </div>
                  </div>
                  <div className="text-right ml-2 flex-shrink-0">
                    <p className="text-xs md:text-sm font-medium text-green-600">75%</p>
                    <p className="text-xs text-gray-500">ETA: 2:30 PM</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 md:p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-400 rounded-full mr-2 md:mr-3 flex-shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm md:text-base font-medium truncate">Tricycle #105 - Zone B</p>
                      <p className="text-xs md:text-sm text-gray-600">Barangay Libertad</p>
                    </div>
                  </div>
                  <div className="text-right ml-2 flex-shrink-0">
                    <p className="text-xs md:text-sm font-medium text-blue-600">45%</p>
                    <p className="text-xs text-gray-500">ETA: 3:15 PM</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 md:p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="w-2 h-2 md:w-3 md:h-3 bg-yellow-400 rounded-full mr-2 md:mr-3 flex-shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm md:text-base font-medium truncate">Tricycle #203 - Zone C</p>
                      <p className="text-xs md:text-sm text-gray-600">Barangay Poblacion</p>
                    </div>
                  </div>
                  <div className="text-right ml-2 flex-shrink-0">
                    <p className="text-xs md:text-sm font-medium text-yellow-600">Starting</p>
                    <p className="text-xs text-gray-500">ETA: 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Collection Statistics */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Today&apos;s Performance</h3>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Collections Completed</span>
                    <span className="text-sm text-gray-900">127 / 150</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full w-4/5"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Fuel Efficiency</span>
                    <span className="text-sm text-gray-900">+23% vs Yesterday</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full w-3/4"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Route Optimization</span>
                    <span className="text-sm text-gray-900">92% Efficient</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full w-11/12"></div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">15.3</p>
                      <p className="text-sm text-gray-600">Tons Collected</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">11</p>
                      <p className="text-sm text-gray-600">Active Vehicles</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Response */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Emergency Response System</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <svg className="mx-auto h-12 w-12 text-red-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 18.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <h4 className="font-medium text-gray-900">Disaster Protocol</h4>
                <p className="text-sm text-gray-600 mt-1">Emergency waste management for typhoons and floods</p>
              </div>
              
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <svg className="mx-auto h-12 w-12 text-orange-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <h4 className="font-medium text-gray-900">Overflow Alert</h4>
                <p className="text-sm text-gray-600 mt-1">Smart bin monitoring and overflow prevention</p>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <svg className="mx-auto h-12 w-12 text-green-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h4 className="font-medium text-gray-900">All Systems Normal</h4>
                <p className="text-sm text-gray-600 mt-1">No emergency alerts at this time</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
