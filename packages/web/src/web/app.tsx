import { Route, Switch } from "wouter";
import Index from "./pages/index";
import { Provider } from "./components/provider";
import ChatWidget from "./components/chat-widget";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
      </Switch>
      <ChatWidget />
    </Provider>
  );
}

export default App;
