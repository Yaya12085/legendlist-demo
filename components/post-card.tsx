import { PostType } from "@/data";
import { Feather } from "@expo/vector-icons";
import { useRecyclingState } from "@legendapp/list";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const PostCard = ({ item }: { item: PostType }) => {

  const [isLiked, setIsLiked] = useRecyclingState<boolean>(false);
  const [likes, setLikes] = useRecyclingState<number>(item.likes);

  const handleLike = () => {
    setIsLiked(prev => !prev);
    setLikes(prev => (isLiked ? prev - 1 : prev + 1));
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={item.avatar} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.user}>{item.user}</Text>
          <Text style={styles.time}>2h ago</Text>
        </View>
        <Feather name="more-horizontal" size={18} color="#666" />
      </View>

      <Text style={styles.content}>{item.content}</Text>

      <View style={styles.footer}>
        <Action
          icon="heart"
          label={likes || 0}
          active={isLiked || false}
          onPress={handleLike}
        />
        <Action icon="message-circle" label={item.comments} />
        <Action icon="share-2" label={item.shares} />
      </View>
    </View>
  );
};

const Action = ({
  icon,
  label,
  active = false,
  onPress,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: number;
  active?: boolean;
  onPress?: () => void;
}) => (
  <Pressable style={styles.action} onPress={onPress}>
    <Feather
      name={icon}
      size={18}
      color={active ? "#e63946" : "#444"}
    />
    <Text
      style={[
        styles.actionText,
        active && { color: "#e63946" },
      ]}
    >
      {label}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 10
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 8,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },

  headerText: {
    flex: 1,
  },

  user: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111",
  },

  time: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },

  content: {
    paddingHorizontal: 16,
    fontSize: 14,
    lineHeight: 20,
    color: "#222",
    marginBottom: 12,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 8,
  },

  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
  },

  actionText: {
    fontSize: 13,
    color: "#444",
    fontWeight: "500",
  },
});
