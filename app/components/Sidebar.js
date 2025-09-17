import Link from 'next/link';
import Content from './Content';
import History from './History';
import Account from './Account';
export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen  transition-transform translate-x-full bg-gray-800 border-r border-gray-700 md:translate-x-0 dark:bg-gray-800">
      <div className="h-full px-3 pb-4 overflow-y-auto bg-gray-800 dark:bg-gray-800">
        <ul className="space-y-2 font-medium">
          <li>
            <Link href="/" className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-700 group">
              <span className="ml-3">Content</span>
            </Link>
          </li>
          <li>
            <Link href="/posts" className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-700 group">
              <span className="ml-3">History</span>
            </Link>
          </li>
          <li>
            <Link href="/settings" className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-700 group">
              <span className="ml-3">Account</span>
            </Link>
    
          </li>
        </ul>
      </div>
    </aside>
  );
}