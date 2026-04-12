import { BookIcon } from "./icon-base";

type SocialImageProps = {
  width: number;
  height: number;
};

export function SocialImage({ width, height }: SocialImageProps) {
  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 18% 14%, rgba(245, 158, 11, 0.24), transparent 28%), linear-gradient(180deg, #020617 0%, #0f172a 100%)",
        color: "#F8FAFC",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 38,
          borderRadius: 34,
          border: "1px solid rgba(148, 163, 184, 0.16)",
          background: "rgba(15, 23, 42, 0.82)",
          boxShadow: "0 24px 80px rgba(2, 6, 23, 0.45)",
        }}
      />

      <div
        style={{
          display: "flex",
          width: "100%",
          padding: "72px 78px",
          gap: 48,
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 270,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: 18,
              borderRadius: 40,
              background:
                "linear-gradient(180deg, rgba(30, 41, 59, 0.96), rgba(15, 23, 42, 0.96))",
              border: "1px solid rgba(251, 191, 36, 0.18)",
              boxShadow: "0 14px 46px rgba(0, 0, 0, 0.28)",
            }}
          >
            <BookIcon size={220} strokeWidth={16} rounded={46} />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: "#FBBF24",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            <span>Sabbath Study Companion</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 62,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              color: "#FFF7ED",
              marginBottom: 20,
              maxWidth: 700,
            }}
          >
            AI-powered Sabbath School reflection
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.4,
              color: "#CBD5E1",
              maxWidth: 700,
              marginBottom: 28,
            }}
          >
            Summaries, spiritual insights, Bible references, discussion
            questions, and practical applications rooted in Scripture.
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            {[
              "Summary",
              "Bible References",
              "Discussion Questions",
              "Practical Application",
            ].map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "12px 18px",
                  borderRadius: 999,
                  background: "rgba(120, 53, 15, 0.28)",
                  border: "1px solid rgba(245, 158, 11, 0.22)",
                  color: "#FDE68A",
                  fontSize: 21,
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
