import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { HomeFeed } from './screens/HomeFeed';
import { ArticleView } from './screens/ArticleView';
import { WriteEditor } from './screens/WriteEditor';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { DesignSystemShowcase } from './screens/DesignSystemShowcase';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomeFeed },
      { path: 'article/:id', Component: ArticleView },
      { path: 'write', Component: WriteEditor },
      { path: 'discover', Component: DiscoverScreen },
      { path: 'notifications', Component: NotificationsScreen },
      { path: 'profile', Component: ProfileScreen },
      { path: 'design-system', Component: DesignSystemShowcase }
    ]
  }
]);