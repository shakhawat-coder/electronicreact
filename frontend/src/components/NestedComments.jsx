import { useState, useRef, useEffect } from "react";

const Comment = ({ comment, isLast = false, depth = 0, isRootComment = false, parentHasMoreSiblings = false }) => {
  const [totalHeight, setTotalHeight] = useState(0);
  const [hasGrandChildren, setHasGrandChildren] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const repliesRef = useRef(null);

  const hasReplies = comment.replies && comment.replies.length > 0;

  useEffect(() => {
    if (containerRef.current) {
      const calculateTotalHeight = (element) => {
        if (!element) return 0;

        let height = 0;
        const children = element.children;

        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          const rect = child.getBoundingClientRect();
          height += rect.height;

          if (i < children.length - 1) {
            const styles = window.getComputedStyle(child);
            const marginBottom = parseFloat(styles.marginBottom);
            height += marginBottom;
          }
        }

        return height;
      };

      // Check if any child has replies (grandchildren exist)
      const checkForGrandChildren = (replies) => {
        return replies.some(reply => reply.replies && reply.replies.length > 0);
      };

      const contentHeight = contentRef.current ? contentRef.current.getBoundingClientRect().height : 0;

      if (hasReplies) {
        const repliesHeight = calculateTotalHeight(repliesRef.current);
        setTotalHeight(contentHeight + repliesHeight + 16);
        setHasGrandChildren(checkForGrandChildren(comment.replies));
      } else {
        setTotalHeight(contentHeight);
        setHasGrandChildren(false);
      }
    }
  }, [hasReplies, comment.replies]);

  return (
    <div ref={containerRef} className="relative flex">
      {/* Left side - Lines and Avatar */}
      <div className="flex-shrink-0 relative">


        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-700 font-semibold relative z-10 border-2 border-white">
          {comment.author.charAt(0)}
        </div>

        {/* Main vertical line - stops at last child node */}
        {hasReplies && totalHeight > 0 && (
          <div
            className="absolute border-l-2 border-gray-300"
            style={{
              left: "15px",
              top: "40px",
              height: `${totalHeight - 100}px`, // Stops exactly at last child
            }}
          ></div>
        )}

        {/* Vertical line for root comments that have siblings below */}
        {isRootComment && !isLast && (
          <div
            className="absolute border-l-2 border-gray-300"
            style={{
              left: "15px",
              top: "40px",
              // height: `${totalHeight - 100}px`,
              // bottom: "-24px", // Continues to next parent
            }}
          ></div>
        )}

        {/* Vertical line for nested comments that have siblings below */}
        {!isLast  && depth > 0 && (
          <div
            className="absolute border-l-2 border-gray-300"
            style={{
              left: "15px",
              top: "40px",
              bottom: "0px", // Continues through siblings
            }}
          ></div>
        )}
      </div>

      {/* Content and Nested Structure */}
      <div className="flex-1 min-w-0 ml-3">
        {/* Comment Content */}
        <div ref={contentRef} className="bg-gray-100 rounded-lg px-4 py-3 w-max mb-4 border border-gray-200">
          <div className="font-semibold text-gray-800 mb-1">
            {comment.author}
          </div>
          <div className="text-gray-600 text-sm leading-relaxed">{comment.text}</div>
          <div className="flex gap-4 mt-2 text-xs text-gray-500">
            <button className="hover:text-gray-700 font-medium">Like</button>
            <button className="hover:text-gray-700 font-medium">Reply</button>
            <span>{comment.time}</span>
          </div>
        </div>

        {/* Nested Replies */}
        {hasReplies && (
          <div ref={repliesRef} className="relative">
            {comment.replies.map((reply, index) => (
              <div key={index} className="relative">
                {/* Horizontal connection line for each reply */}
                <div
                  className="absolute border-t-2 border-gray-300"
                  style={{
                    left: "-23px",
                    top: "20px",
                    // width: "23px",
                  }}
                ></div>

                <Comment
                  comment={reply}
                  isLast={index === comment.replies.length - 1}
                  depth={depth + 1}
                  isRootComment={false}
                  parentHasMoreSiblings={!isLast || index < comment.replies.length - 1}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const NestedComments = () => {
  const comments = [
    {
      author: "আহমেদ করিম",
      text: "এটি একটি দুর্দান্ত পোস্ট! অনেক কিছু শিখলাম এখান থেকে। ",
      time: "4d",
      replies: [
        {
          author: "রাহেলা খাতুন",
          text: "একদম সহমত! এই ধরনের কন্টেন্ট আরো চাই। অনেক উপকারী তথ্য পেলাম।",
          time: "4d",
          replies: [
            {
              author: "তানভীর হক",
              text: "হ্যাঁ, আমিও একই কথা বলছিলাম। লেখক সত্যিই ভালো ব্যাখ্যা করেছেন সবকিছু।",
              time: "4d",
              replies: [
                {
                  author: "রাহেলা খাতুন",
                  text: "একদম সহমত! ",
                  time: "4d",
                  replies: [
                    {
                      author: "তানভীর হক",
                      text: "হ্যাঁ, আমিও একই কথা বলছিলাম। লেখক সত্যিই ভালো ব্যাখ্যা করেছেন সবকিছু।",
                      time: "4d",
                      replies: [], // Last grandchild - line stops here
                    },
                    {
                      author: "সজীব আহমেদ",
                      text: "আমারও একই মতামত। আরো এমন পোস্ট চাই।",
                      time: "4d",
                      replies: [], // Last grandchild - line stops here
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          author: "নুসরাত জাহান",
          text: "একদম সহমত! এই ধরনের কন্টেন্ট আরো চাই। অনেক উপকারী তথ্য পেলাম।",
          time: "4d",
          replies: [
            {
              author: "করিমুল ইসলাম",
              text: "আমিও সম্পূর্ণ একমত। খুবই ভালো লেগেছে এই পোস্টটি।",
              time: "4d",
              replies: [], // Last child - line stops here
            },
          ],
        },
      ],
    },
    {
      author: "সাবিনা আক্তার",
      text: "চমৎকার তথ্য শেয়ার করার জন্য ধন্যবাদ! আমার অনেক প্রশ্নের উত্তর পেয়ে গেছি।",
      time: "4d",
      replies: [], // No children - no vertical line
    },
    {
      author: "রফিকুল ইসলাম",
      text: "চমৎকার তথ্য শেয়ার করার জন্য ধন্যবাদ! আমার অনেক প্রশ্নের উত্তর পেয়ে গেছি।",
      time: "4d",
      replies: [
        {
          author: "রাহেলা খাতুন",
          text: "একদম সহমত! এই ধরনের কন্টেন্ট আরো চাই। অনেক উপকারী তথ্য পেলাম।",
          time: "4d",
          replies: [
            {
              author: "তানভীর হক",
              text: "হ্যাঁ, আমিও একই কথা বলছিলাম। লেখক সত্যিই ভালো ব্যাখ্যা করেছেন সবকিছু।",
              time: "4d",
              replies: [
                {
                  author: "নাজমুল হাসান",
                  text: "সত্যিই অসাধারণ ব্যাখ্যা। অনেক কিছু বুঝতে পারলাম।",
                  time: "4d",
                  replies: [], // Last grandchild - line stops here
                },
              ],
            },
          ],
        },
      ],
    },
  ];

  return (
    <div className="mx-auto p-6 bg-white max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">কমেন্টস</h1>

      <div className="space-y-8">
        {comments.map((comment, index) => (
          <div key={index} className="relative">
            <Comment
              comment={comment}
              isLast={index === comments.length - 1}
              depth={0}
              isRootComment={true}
              parentHasMoreSiblings={index < comments.length - 1}
            />

            {/* Separator between different parent comments */}
            {index < comments.length - 1 && (
              <div className="mt-20 mb-2"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NestedComments;