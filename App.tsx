import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const ROLES = ['button', 'checkbox', 'radio', 'switch', 'tab'] as const;

function Control({ role }: { role: (typeof ROLES)[number] }) {
  const [presses, setPresses] = useState(0);
  return (
    <Pressable
      role={role}
      aria-label={`role="${role}"`}
      aria-checked={role === 'checkbox' || role === 'radio' || role === 'switch' ? presses % 2 === 1 : undefined}
      aria-selected={role === 'tab' ? presses % 2 === 1 : undefined}
      onPress={() => setPresses((count) => count + 1)}
      style={styles.control}
    >
      <Text>{`role="${role}": onPress called ${presses} times`}</Text>
    </Pressable>
  );
}

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  return (
    <ScrollView
      onScroll={(event) => setScrollY(Math.round(event.nativeEvent.contentOffset.y))}
      scrollEventThrottle={16}
    >
      <View style={styles.page}>
        <Text>Tab to each control, then press Space, then Enter.</Text>
        <Text>{`Page scrolled: ${scrollY} px`}</Text>
        {ROLES.map((role) => (
          <Control key={role} role={role} />
        ))}
        {/* Room to scroll, so a Space that scrolls the page shows. */}
        <View style={styles.spacer} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 10 },
  control: { padding: 10, borderWidth: 1, borderColor: '#888', borderRadius: 5 },
  spacer: { height: 3000 },
});
