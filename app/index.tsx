import { PostCard } from "@/components/post-card";
import { generatePosts, PostType } from "@/data";
import { LegendList, LegendListRenderItemProps } from "@legendapp/list";
import { Dimensions, View } from "react-native";

export default function Index() {

  const datas = generatePosts(100);

  const renderItem = ({ item }: LegendListRenderItemProps<PostType>) => {
    return <PostCard item={item} />
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#fff",
      }}
    >
      <LegendList
        data={datas}
        renderItem={renderItem}
        keyExtractor={(item) => `${item.id}`}
        recycleItems={true}
        maintainVisibleContentPosition
        contentContainerStyle={{
          padding: 6,
          gap: 4,
        }}
        showsVerticalScrollIndicator={false}
        drawDistance={Dimensions.get("window").height}
      />
    </View>
  );
}
