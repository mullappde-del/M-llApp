import { POINTS } from '@muell/shared';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/constants/theme';
import { DEMO_CATEGORIES, DEMO_ITEMS } from '../../src/data/quizDemo';
import { useAppStore } from '../../src/stores/appStore';

export default function QuizScreen() {
  const addPoints = useAppStore((s) => s.addPoints);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);

  const item = DEMO_ITEMS[index % DEMO_ITEMS.length];

  const shuffledCategories = useMemo(
    () => [...DEMO_CATEGORIES].sort(() => Math.random() - 0.5),
    [index]
  );

  const handleAnswer = (categoryId: string) => {
    const correct = categoryId === item.correctCategoryId;
    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      let gained = POINTS.quizCorrect;
      if (newStreak > 0 && newStreak % 5 === 0) gained += POINTS.streakBonus;
      addPoints(gained);
      setFeedback(`✅ Richtig! +${gained} Punkte${newStreak % 5 === 0 ? ' (Serienbonus!)' : ''}`);
    } else {
      setStreak(0);
      setFeedback(`❌ ${item.explanation}`);
    }
  };

  const next = () => {
    setFeedback(null);
    setIndex((i) => i + 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.imagePlaceholder}>
        <Text style={styles.itemEmoji}>🗑️</Text>
        <Text style={styles.itemName}>{item.name}</Text>
      </View>

      <Text style={styles.prompt}>In welche Tonne gehört das?</Text>

      {shuffledCategories.map((cat) => (
        <Pressable
          key={cat.id}
          style={[styles.option, { borderColor: cat.color }]}
          onPress={() => !feedback && handleAnswer(cat.id)}
          disabled={!!feedback}
        >
          <View style={[styles.dot, { backgroundColor: cat.color }]} />
          <Text style={styles.optionText}>{cat.german_name}</Text>
        </Pressable>
      ))}

      {feedback && (
        <View style={styles.feedbackBox}>
          <Text style={styles.feedback}>{feedback}</Text>
          <Pressable style={styles.nextBtn} onPress={next}>
            <Text style={styles.nextText}>Nächste Frage</Text>
          </Pressable>
        </View>
      )}

      <Text style={styles.streak}>Serie: {streak} 🔥</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  imagePlaceholder: {
    height: 160,
    backgroundColor: colors.card,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  itemEmoji: { fontSize: 48 },
  itemName: { fontSize: 22, fontWeight: '700', marginTop: 8 },
  prompt: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 2,
  },
  dot: { width: 16, height: 16, borderRadius: 8 },
  optionText: { fontSize: 15, fontWeight: '500' },
  feedbackBox: { marginTop: 12, gap: 8 },
  feedback: { fontSize: 15, lineHeight: 22 },
  nextBtn: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextText: { color: '#fff', fontWeight: '600' },
  streak: { textAlign: 'center', marginTop: 8, color: colors.textMuted },
});
