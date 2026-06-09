import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase";
import { MessageCircle, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Post = {
  id: string;
  message: string;
  likes: number;
  relates: number;
  created_at: string;
  anonymous_name: string | null;
};

type Reply = {
  id: string;
  post_id: string;
  message: string;
  created_at: string;
  anonymous_name: string | null;
};

export default function Community() {

  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([]);
  const [replies, setReplies] = useState<Record<string, Reply[]>>({});
  const [newPost, setNewPost] = useState("");
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const [showReplies, setShowReplies] = useState<Record<string, boolean>>({});

  // ✅ GET USER NAME
  const getUserName = async () => {
    const { data: { user } } = await supabase.auth.getUser();

    return (
      user?.user_metadata?.full_name ||
      user?.email?.split("@")[0] ||
      "User"
    );
  };

  // ✅ LOAD POSTS
  const loadPosts = async () => {
    const { data, error } = await supabase
      .from("community_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log("❌ Load posts error:", error);
      return;
    }

    setPosts(data || []);
  };

  // ✅ LOAD REPLIES
  const loadReplies = async (postId: string) => {
    const { data, error } = await supabase
      .from("community_replies")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (!error && data) {
      setReplies((prev) => ({
        ...prev,
        [postId]: data,
      }));
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // 🔥 FIXED POST FUNCTION
  const handlePost = async () => {
    if (!newPost.trim()) return;

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      return;
    }

    const name = await getUserName();

    const { error } = await supabase.from("community_posts").insert([
      {
        message: newPost,
        anonymous_name: name,
        user_id: user.id, // ✅ REQUIRED
      },
    ]);

    if (error) {
      console.log("❌ Post error:", error);
      alert("Failed to post");
      return;
    }

    setNewPost("");
    loadPosts();
  };

  // LIKE
  const handleLike = async (post: Post) => {
    await supabase
      .from("community_posts")
      .update({ likes: post.likes + 1 })
      .eq("id", post.id);

    loadPosts();
  };

  // RELATE
  const handleRelate = async (post: Post) => {
    await supabase
      .from("community_posts")
      .update({ relates: post.relates + 1 })
      .eq("id", post.id);

    loadPosts();
  };

  // 🔥 FIXED REPLY FUNCTION
  const handleReply = async (postId: string) => {
    const message = replyText[postId];
    if (!message?.trim()) return;

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      return;
    }

    const name = await getUserName();

    const { error } = await supabase.from("community_replies").insert([
      {
        post_id: postId,
        message,
        anonymous_name: name,
        user_id: user.id, // ✅ FIXED
      },
    ]);

    if (error) {
      console.log("❌ Reply error:", error);
      return;
    }

    setReplyText((prev) => ({
      ...prev,
      [postId]: "",
    }));

    loadReplies(postId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-10 px-4 flex justify-center">

      <div className="w-full max-w-2xl space-y-6">

        {/* Back Button */}
        <button
          onClick={() => navigate("/menu")}
          className="text-gray-700 hover:text-black flex items-center gap-2"
        >
          <span className="text-lg">←</span> Back
        </button>

        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-purple-700">
            Peer Support Community
          </h1>
          <p className="text-purple-600">
            Share kindness, support others 💜
          </p>
        </div>

        {/* POST BOX */}
        <div className="bg-white rounded-xl shadow p-4">

          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Write something supportive..."
            className="w-full border rounded-lg p-3 outline-none"
          />

          <button
            onClick={handlePost}
            className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Send size={16} /> Post
          </button>

        </div>

        {/* POSTS */}
        {posts.map((post) => {
          const name = post.anonymous_name || "User";
          const avatar = name.charAt(0).toUpperCase();

          return (
            <div key={post.id} className="bg-white rounded-xl shadow p-5">

              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
                  {avatar}
                </div>

                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(post.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="text-gray-800 mb-3">{post.message}</p>

              <div className="flex gap-6 text-sm mb-3">

                <button onClick={() => handleLike(post)}>
                  ❤️ {post.likes}
                </button>

                <button onClick={() => handleRelate(post)}>
                  🤗 {post.relates}
                </button>

                <button
                  onClick={() => {
                    setShowReplies((prev) => ({
                      ...prev,
                      [post.id]: !prev[post.id],
                    }));
                    loadReplies(post.id);
                  }}
                  className="flex items-center gap-1"
                >
                  <MessageCircle size={16} /> Reply
                </button>

              </div>

              {/* Replies */}
              {showReplies[post.id] && (
                <div className="mt-3 space-y-2">

                  <div className="flex gap-2">
                    <input
                      value={replyText[post.id] || ""}
                      onChange={(e) =>
                        setReplyText((prev) => ({
                          ...prev,
                          [post.id]: e.target.value,
                        }))
                      }
                      placeholder="Write a reply..."
                      className="flex-1 border rounded-lg px-3 py-2"
                    />

                    <button
                      onClick={() => handleReply(post.id)}
                      className="bg-purple-600 text-white px-3 rounded-lg"
                    >
                      Send
                    </button>
                  </div>

                  {replies[post.id]?.map((reply) => {
                    const replyName = reply.anonymous_name || "User";
                    const replyAvatar = replyName.charAt(0);

                    return (
                      <div
                        key={reply.id}
                        className="flex items-start gap-2 bg-gray-100 p-2 rounded"
                      >
                        <div className="w-7 h-7 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs">
                          {replyAvatar}
                        </div>

                        <div className="text-sm">
                          <span className="font-semibold">
                            {replyName}
                          </span>
                          <span className="ml-1">
                            {reply.message}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}