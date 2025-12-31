import { Theme, DailyContent } from '@/types'

// 7 Universal Themes - one for each day of the week
export const THEMES: Theme[] = [
  { id: '1', name: 'Compassion', name_vi: 'Lòng Từ Bi', day_of_week: 0 },
  { id: '2', name: 'Gratitude', name_vi: 'Lòng Biết Ơn', day_of_week: 1 },
  { id: '3', name: 'Patience', name_vi: 'Kiên Nhẫn', day_of_week: 2 },
  { id: '4', name: 'Forgiveness', name_vi: 'Sự Tha Thứ', day_of_week: 3 },
  { id: '5', name: 'Hope', name_vi: 'Hy Vọng', day_of_week: 4 },
  { id: '6', name: 'Humility', name_vi: 'Khiêm Tốn', day_of_week: 5 },
  { id: '7', name: 'Peace', name_vi: 'Bình An', day_of_week: 6 },
]

// Buddhism content - English and Vietnamese - 7 days
const CONTENT_DATA: DailyContent[] = [
  
  // ============================================
  // DAY 1: COMPASSION (Sunday)
  // ============================================
  
  {
    id: 'bud-comp-en',
    theme_id: '1',
    religion: 'buddhism',
    language: 'en',
    original_text: 'Just as a mother would protect her only child with her life, even so let one cultivate a boundless love towards all beings.',
    original_source: 'Karaniya Metta Sutta',
    friendly_text: `Think about how fiercely a mother protects her child—that instinctive, unconditional love that asks nothing in return. The Buddha invites us to expand that same protective warmth to everyone we encounter. Not just family or friends, but strangers, difficult people, even ourselves.

This isn't about being naive or letting people walk over you. It's about recognizing that everyone is fighting their own battle, carrying their own burdens, experiencing their own suffering. When we approach others with this understanding, something shifts inside us. Our judgments soften. Our patience grows.

Compassion isn't a feeling we wait to have—it's a practice we cultivate. Start small. The barista who got your order wrong. The driver who cut you off. The family member who said the wrong thing. Each interaction is an opportunity to practice boundless love.

The beautiful truth is that compassion costs us nothing but gives us everything. When we open our hearts, we free ourselves from the prison of constant judgment and reaction. We find peace not by changing others, but by changing how we relate to them.`,
    audio_url: '/audio/buddhism/compassion-en.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-comp-${i}/800/600`),
    created_at: new Date().toISOString()
  },
  
  {
    id: 'bud-comp-vi',
    theme_id: '1',
    religion: 'buddhism',
    language: 'vi',
    original_text: 'Như người mẹ bảo vệ con một của mình bằng chính mạng sống, hãy tu tập tình thương vô biên đối với tất cả chúng sinh.',
    original_source: 'Kinh Từ Bi (Karaniya Metta Sutta)',
    friendly_text: `Hãy nghĩ về cách một người mẹ bảo vệ con mình—tình yêu bản năng, vô điều kiện, không đòi hỏi gì đáp lại. Đức Phật mời gọi chúng ta mở rộng sự ấm áp che chở đó đến với mọi người chúng ta gặp. Không chỉ gia đình hay bạn bè, mà cả người lạ, người khó tính, và cả chính bản thân mình.

Đây không phải là ngây thơ hay để người khác lợi dụng. Đây là nhận ra rằng mỗi người đều đang chiến đấu trận chiến riêng, gánh vác gánh nặng riêng, trải qua khổ đau riêng. Khi chúng ta tiếp cận người khác với sự thấu hiểu này, điều gì đó thay đổi bên trong chúng ta. Sự phán xét của chúng ta dịu đi. Sự kiên nhẫn của chúng ta lớn lên.

Từ bi không phải là cảm giác chúng ta chờ đợi—đó là sự thực hành chúng ta tu tập. Bắt đầu từ điều nhỏ. Người pha cà phê làm sai đơn của bạn. Người lái xe cắt ngang. Người thân nói điều không hay. Mỗi tương tác là cơ hội để thực hành tình thương vô biên.

Sự thật đẹp đẽ là từ bi không tốn gì nhưng cho chúng ta mọi thứ. Khi mở rộng trái tim, chúng ta giải thoát bản thân khỏi nhà tù của phán xét và phản ứng liên tục. Chúng ta tìm được bình an không phải bằng cách thay đổi người khác, mà bằng cách thay đổi cách chúng ta đối đãi với họ.`,
    audio_url: '/audio/buddhism/compassion-vi.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-comp-vi-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  // ============================================
  // DAY 2: GRATITUDE (Monday)
  // ============================================
  
  {
    id: 'bud-grat-en',
    theme_id: '2',
    religion: 'buddhism',
    language: 'en',
    original_text: 'Let us rise up and be thankful, for if we didn\'t learn a lot today, at least we learned a little, and if we didn\'t learn a little, at least we didn\'t get sick, and if we got sick, at least we didn\'t die; so, let us all be thankful.',
    original_source: 'Attributed to the Buddha',
    friendly_text: `This teaching reveals the Buddhist art of gratitude through perspective. Notice how the Buddha guides us down a ladder of expectations until we arrive at the most fundamental gift: being alive. It's not toxic positivity—it's radical realism about how precious each moment actually is.

We spend so much energy focused on what we lack. The promotion we didn't get. The relationship that ended. The goal we haven't reached. Meanwhile, countless blessings flow by unnoticed—the breath entering our lungs right now, the fact that we woke up this morning, the ability to read these words.

Gratitude practice in Buddhism isn't about ignoring problems or pretending everything is fine. It's about expanding our awareness to include what's going well alongside what isn't. Both are true. Both deserve our attention. But we've trained ourselves to see only the negative.

Try this: before you fall asleep tonight, mentally walk through your day and find three things you're grateful for. They don't have to be big. The warmth of your morning coffee. A moment of laughter. The sunset you glimpsed. This practice literally rewires your brain over time, training it to notice abundance rather than scarcity. That's not just philosophy—that's neuroscience.`,
    audio_url: '/audio/buddhism/gratitude-en.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-grat-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  {
    id: 'bud-grat-vi',
    theme_id: '2',
    religion: 'buddhism',
    language: 'vi',
    original_text: 'Hãy thức dậy và biết ơn, vì nếu hôm nay chúng ta không học được nhiều, ít nhất chúng ta đã học được một chút, và nếu chúng ta không học được gì, ít nhất chúng ta không bị bệnh, và nếu chúng ta bị bệnh, ít nhất chúng ta không chết; vì vậy, hãy tất cả đều biết ơn.',
    original_source: 'Truyền thống ghi cho Đức Phật',
    friendly_text: `Lời dạy này tiết lộ nghệ thuật biết ơn của Phật giáo thông qua góc nhìn. Hãy chú ý cách Đức Phật hướng dẫn chúng ta đi xuống thang kỳ vọng cho đến khi chúng ta đến với món quà cơ bản nhất: còn sống. Đây không phải là sự tích cực độc hại—đây là sự thực tế triệt để về việc mỗi khoảnh khắc thực sự quý giá đến nhường nào.

Chúng ta dành quá nhiều năng lượng tập trung vào những gì chúng ta thiếu. Sự thăng tiến mà chúng ta không đạt được. Mối quan hệ đã kết thúc. Mục tiêu chúng ta chưa đạt được. Trong khi đó, vô số ân phước trôi qua không được chú ý—hơi thở đang vào phổi chúng ta ngay bây giờ, việc chúng ta thức dậy sáng nay, khả năng đọc những từ này.

Thực hành biết ơn trong Phật giáo không phải là bỏ qua vấn đề hay giả vờ mọi thứ đều ổn. Đó là mở rộng nhận thức của chúng ta để bao gồm những gì đang tốt đẹp cùng với những gì không. Cả hai đều đúng. Cả hai đều xứng đáng được chú ý. Nhưng chúng ta đã tự huấn luyện mình chỉ nhìn thấy tiêu cực.

Hãy thử điều này: trước khi ngủ tối nay, hãy đi qua ngày của bạn trong tâm trí và tìm ba điều bạn biết ơn. Chúng không cần phải lớn. Sự ấm áp của ly cà phê buổi sáng. Một khoảnh khắc cười. Hoàng hôn bạn thoáng thấy. Thực hành này thực sự tái cấu trúc não của bạn theo thời gian, huấn luyện nó nhận ra sự dồi dào thay vì sự khan hiếm.`,
    audio_url: '/audio/buddhism/gratitude-vi.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-grat-vi-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  // ============================================
  // DAY 3: PATIENCE (Tuesday)
  // ============================================
  
  {
    id: 'bud-pat-en',
    theme_id: '3',
    religion: 'buddhism',
    language: 'en',
    original_text: 'Patience is the highest asceticism. Patience is the supreme nirvana, say the Buddhas.',
    original_source: 'Dhammapada, Verse 184',
    friendly_text: `The Buddha places patience above all other spiritual practices. Not meditation. Not generosity. Not even wisdom. Patience. Why would this simple quality rank so high?

Because patience is where theory meets reality. It's easy to be peaceful when life goes your way. The real test comes when the universe doesn't cooperate—when the traffic is endless, when the person is impossible, when the situation refuses to resolve. In these moments, patience becomes the practice.

Patience isn't passive waiting or suppressed frustration. It's an active choice to remain present and composed while circumstances unfold at their own pace. It's trusting that this moment, however difficult, is workable. It's refusing to add the suffering of resistance to the pain of the situation.

The Buddhist understanding of patience includes three levels: patience with hardship, patience with the spiritual path, and patience in understanding deep truths. All three require us to release our demand that things be different than they are right now.

When you feel impatience rising—that heat in your chest, that urge to force or flee—pause. Take one breath. Recognize that your impatience won't speed anything up; it will only make you suffer more. This is where awakening happens: not in peaceful moments, but in difficult ones met with patience.`,
    audio_url: '/audio/buddhism/patience-en.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-pat-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  {
    id: 'bud-pat-vi',
    theme_id: '3',
    religion: 'buddhism',
    language: 'vi',
    original_text: 'Nhẫn nhục là khổ hạnh cao nhất. Nhẫn nhục là niết bàn tối thượng, chư Phật dạy như vậy.',
    original_source: 'Kinh Pháp Cú, Kệ 184',
    friendly_text: `Đức Phật đặt nhẫn nhục lên trên tất cả các thực hành tâm linh khác. Không phải thiền định. Không phải bố thí. Thậm chí không phải trí tuệ. Nhẫn nhục. Tại sao phẩm chất đơn giản này lại được xếp hạng cao như vậy?

Bởi vì nhẫn nhục là nơi lý thuyết gặp thực tế. Dễ dàng để bình an khi cuộc sống thuận lợi. Thử thách thực sự đến khi vũ trụ không hợp tác—khi giao thông bất tận, khi người ta khó chịu, khi tình huống từ chối giải quyết. Trong những khoảnh khắc này, nhẫn nhục trở thành sự thực hành.

Nhẫn nhục không phải là chờ đợi thụ động hay kìm nén sự thất vọng. Đó là sự lựa chọn chủ động để giữ hiện diện và bình tĩnh trong khi hoàn cảnh diễn ra theo nhịp độ riêng của chúng. Đó là tin tưởng rằng khoảnh khắc này, dù khó khăn đến đâu, có thể xử lý được. Đó là từ chối thêm sự đau khổ của sự kháng cự vào nỗi đau của tình huống.

Sự hiểu biết Phật giáo về nhẫn nhục bao gồm ba cấp độ: nhẫn nhục với gian khổ, nhẫn nhục với con đường tâm linh, và nhẫn nhục trong việc hiểu những chân lý sâu xa. Cả ba đều yêu cầu chúng ta buông bỏ đòi hỏi rằng mọi thứ phải khác với những gì chúng đang là ngay bây giờ.

Khi bạn cảm thấy sự thiếu kiên nhẫn dâng lên—sự nóng trong ngực, sự thôi thúc ép buộc hay trốn chạy—hãy dừng lại. Hít một hơi. Nhận ra rằng sự thiếu kiên nhẫn của bạn sẽ không làm nhanh hơn bất cứ điều gì; nó chỉ làm bạn đau khổ hơn. Đây là nơi giác ngộ xảy ra: không phải trong những khoảnh khắc bình yên, mà trong những khoảnh khắc khó khăn được đáp ứng bằng nhẫn nhục.`,
    audio_url: '/audio/buddhism/patience-vi.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-pat-vi-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  // ============================================
  // DAY 4: FORGIVENESS (Wednesday)
  // ============================================
  
  {
    id: 'bud-forg-en',
    theme_id: '4',
    religion: 'buddhism',
    language: 'en',
    original_text: 'Holding on to anger is like grasping a hot coal with the intent of throwing it at someone else; you are the one who gets burned.',
    original_source: 'Attributed to the Buddha',
    friendly_text: `This teaching cuts to the heart of why forgiveness matters—not for the person who wronged you, but for yourself. When we refuse to forgive, we think we're punishing the other person. In reality, we're carrying poison in our own hearts while they often move on unaware.

Forgiveness in Buddhism isn't about saying what happened was okay. It's not about reconciling or trusting again. It's about releasing yourself from the prison of resentment. The person who hurt you may never apologize, may never change, may never even know you're angry. But you know. And that anger is burning you from the inside.

Think about how much mental energy you've spent replaying old hurts. Imagining confrontations. Nursing grudges. That's time and energy stolen from your present life, from the people who actually deserve your attention, from the peace you could be experiencing right now.

Forgiveness is a practice, not a feeling. You don't wait until you feel like forgiving. You practice forgiveness and the feeling follows. Start with the intention: "May I release this burden. May I be free from this resentment." You might need to say it a hundred times. That's okay. Each time, you loosen the grip of the hot coal just a little more.

The deepest forgiveness includes forgiving yourself—for mistakes, for not knowing better, for being human. You too deserve to be released from the prison of past failures.`,
    audio_url: '/audio/buddhism/forgiveness-en.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-forg-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  {
    id: 'bud-forg-vi',
    theme_id: '4',
    religion: 'buddhism',
    language: 'vi',
    original_text: 'Giữ lấy cơn giận giống như nắm than hồng với ý định ném vào người khác; chính bạn là người bị bỏng.',
    original_source: 'Truyền thống ghi cho Đức Phật',
    friendly_text: `Lời dạy này đi thẳng vào cốt lõi của lý do tại sao tha thứ quan trọng—không phải cho người đã làm tổn thương bạn, mà cho chính bạn. Khi chúng ta từ chối tha thứ, chúng ta nghĩ mình đang trừng phạt người kia. Trong thực tế, chúng ta đang mang chất độc trong trái tim mình trong khi họ thường tiếp tục sống mà không biết.

Tha thứ trong Phật giáo không phải là nói rằng những gì đã xảy ra là đúng. Đó không phải là hòa giải hay tin tưởng lại. Đó là giải phóng bản thân khỏi nhà tù của sự oán hận. Người làm tổn thương bạn có thể không bao giờ xin lỗi, có thể không bao giờ thay đổi, thậm chí có thể không bao giờ biết bạn đang giận. Nhưng bạn biết. Và sự giận dữ đó đang đốt cháy bạn từ bên trong.

Hãy nghĩ về bao nhiêu năng lượng tinh thần bạn đã dành để nhớ lại những tổn thương cũ. Tưởng tượng những cuộc đối đầu. Nuôi dưỡng mối hận thù. Đó là thời gian và năng lượng bị đánh cắp từ cuộc sống hiện tại của bạn, từ những người thực sự xứng đáng với sự chú ý của bạn, từ sự bình an mà bạn có thể đang trải nghiệm ngay bây giờ.

Tha thứ là một sự thực hành, không phải một cảm giác. Bạn không đợi đến khi bạn cảm thấy muốn tha thứ. Bạn thực hành tha thứ và cảm giác sẽ theo sau. Bắt đầu với ý định: "Nguyện cho tôi buông bỏ gánh nặng này. Nguyện cho tôi được tự do khỏi sự oán hận này." Bạn có thể cần nói điều đó hàng trăm lần. Không sao cả. Mỗi lần, bạn nới lỏng sự nắm giữ than hồng thêm một chút.

Sự tha thứ sâu sắc nhất bao gồm tha thứ cho chính mình—vì những sai lầm, vì không biết tốt hơn, vì làm người. Bạn cũng xứng đáng được giải thoát khỏi nhà tù của những thất bại trong quá khứ.`,
    audio_url: '/audio/buddhism/forgiveness-vi.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-forg-vi-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  // ============================================
  // DAY 5: HOPE (Thursday)
  // ============================================
  
  {
    id: 'bud-hope-en',
    theme_id: '5',
    religion: 'buddhism',
    language: 'en',
    original_text: 'No matter how hard the past, you can always begin again.',
    original_source: 'Attributed to the Buddha',
    friendly_text: `This is Buddhism's radical message of hope: transformation is always possible. No karma is so heavy that it cannot be worked with. No habit is so ingrained that it cannot be changed. No story about yourself is so fixed that it cannot be rewritten.

The Buddha himself is proof of this. He tried extreme asceticism and failed. He tried extreme indulgence and failed. But he didn't define himself by those failures. He began again. And in that new beginning, he found enlightenment.

Every moment is a fresh start. This isn't naive optimism—it's the fundamental nature of reality. Each breath is new. Each thought arises fresh. The person you were yesterday, even the person you were five minutes ago, is gone. You are constantly being reborn.

Hope in Buddhism isn't about wishing things were different or waiting for circumstances to change. It's about recognizing your own capacity for change. You have within you everything you need to transform suffering into wisdom, confusion into clarity, fear into courage.

Whatever you're carrying—shame, failure, regret, pain—set it down, just for this moment. Take a breath. Feel the possibility that lives in this instant. The past is memory. The future is imagination. Right now, in this present moment, you are free to choose differently. That freedom is the source of all genuine hope.`,
    audio_url: '/audio/buddhism/hope-en.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-hope-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  {
    id: 'bud-hope-vi',
    theme_id: '5',
    religion: 'buddhism',
    language: 'vi',
    original_text: 'Dù quá khứ có khó khăn đến đâu, bạn luôn có thể bắt đầu lại.',
    original_source: 'Truyền thống ghi cho Đức Phật',
    friendly_text: `Đây là thông điệp hy vọng triệt để của Phật giáo: sự chuyển hóa luôn có thể. Không có nghiệp nào nặng đến mức không thể làm việc với nó. Không có thói quen nào ăn sâu đến mức không thể thay đổi. Không có câu chuyện nào về bản thân bạn cố định đến mức không thể viết lại.

Chính Đức Phật là bằng chứng của điều này. Ngài đã thử khổ hạnh cực đoan và thất bại. Ngài đã thử hưởng thụ cực đoan và thất bại. Nhưng Ngài không định nghĩa bản thân bằng những thất bại đó. Ngài bắt đầu lại. Và trong sự bắt đầu mới đó, Ngài đã tìm thấy giác ngộ.

Mỗi khoảnh khắc là một khởi đầu mới. Đây không phải là sự lạc quan ngây thơ—đây là bản chất cơ bản của thực tại. Mỗi hơi thở là mới. Mỗi suy nghĩ khởi sinh tươi mới. Người bạn đã là ngày hôm qua, thậm chí người bạn đã là năm phút trước, đã qua. Bạn đang liên tục được tái sinh.

Hy vọng trong Phật giáo không phải là mong muốn mọi thứ khác đi hay chờ đợi hoàn cảnh thay đổi. Đó là nhận ra khả năng thay đổi của chính bạn. Bạn có trong mình mọi thứ bạn cần để chuyển hóa khổ đau thành trí tuệ, sự nhầm lẫn thành sự rõ ràng, sợ hãi thành dũng cảm.

Bất cứ điều gì bạn đang mang—xấu hổ, thất bại, hối tiếc, đau đớn—hãy đặt nó xuống, chỉ trong khoảnh khắc này. Hít một hơi. Cảm nhận khả năng sống trong khoảnh khắc này. Quá khứ là ký ức. Tương lai là tưởng tượng. Ngay bây giờ, trong khoảnh khắc hiện tại này, bạn tự do để chọn khác đi. Sự tự do đó là nguồn gốc của mọi hy vọng chân thật.`,
    audio_url: '/audio/buddhism/hope-vi.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-hope-vi-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  // ============================================
  // DAY 6: HUMILITY (Friday)
  // ============================================
  
  {
    id: 'bud-hum-en',
    theme_id: '6',
    religion: 'buddhism',
    language: 'en',
    original_text: 'Should a seeker not find a companion who is better or equal, let them resolutely pursue a solitary course; there is no fellowship with the fool.',
    original_source: 'Dhammapada, Verse 61',
    friendly_text: `This teaching might seem harsh, but it contains profound humility. The Buddha isn't saying to look down on others—he's saying to honestly assess whether your companions lift you up or drag you down, and to have the humility to walk alone rather than compromise your path.

True humility isn't thinking less of yourself. It's thinking of yourself less. It's being honest about your limitations while remaining open to growth. It's recognizing that you don't have all the answers, that every person you meet might be your teacher, that the universe is vast and your understanding is small.

The humble person doesn't need to prove anything. They don't need to win arguments or impress others or defend their ego. They're free to learn, to change their mind, to say "I don't know" or "I was wrong." This freedom is incredibly liberating.

Humility also means accepting where you are on the path. You might wish you were more enlightened, more patient, more wise. But you are where you are. Fighting that reality only creates more suffering. The humble approach is to start from where you actually are, not from where you wish you were.

Even the Buddha, after his enlightenment, continued to learn and adapt. Humility isn't a destination—it's a posture you maintain throughout the journey.`,
    audio_url: '/audio/buddhism/humility-en.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-hum-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  {
    id: 'bud-hum-vi',
    theme_id: '6',
    religion: 'buddhism',
    language: 'vi',
    original_text: 'Nếu người tìm đạo không tìm được bạn đồng hành tốt hơn hoặc bằng mình, hãy kiên quyết theo đuổi con đường cô độc; không có tình bạn với kẻ ngu.',
    original_source: 'Kinh Pháp Cú, Kệ 61',
    friendly_text: `Lời dạy này có vẻ khắc nghiệt, nhưng nó chứa đựng sự khiêm tốn sâu sắc. Đức Phật không nói để coi thường người khác—Ngài nói để đánh giá trung thực xem bạn bè của bạn nâng bạn lên hay kéo bạn xuống, và có sự khiêm tốn để đi một mình thay vì thỏa hiệp con đường của bạn.

Khiêm tốn thực sự không phải là nghĩ ít về bản thân. Đó là nghĩ về bản thân ít hơn. Đó là trung thực về những hạn chế của bạn trong khi vẫn mở lòng với sự phát triển. Đó là nhận ra rằng bạn không có tất cả các câu trả lời, rằng mọi người bạn gặp có thể là thầy của bạn, rằng vũ trụ rộng lớn và sự hiểu biết của bạn nhỏ bé.

Người khiêm tốn không cần chứng minh điều gì. Họ không cần thắng tranh luận hay gây ấn tượng với người khác hay bảo vệ cái tôi của họ. Họ tự do để học hỏi, để thay đổi suy nghĩ, để nói "Tôi không biết" hay "Tôi đã sai." Sự tự do này cực kỳ giải phóng.

Khiêm tốn cũng có nghĩa là chấp nhận bạn đang ở đâu trên con đường. Bạn có thể mong muốn mình giác ngộ hơn, kiên nhẫn hơn, khôn ngoan hơn. Nhưng bạn đang ở nơi bạn đang ở. Chống lại thực tế đó chỉ tạo ra nhiều đau khổ hơn. Cách tiếp cận khiêm tốn là bắt đầu từ nơi bạn thực sự đang ở, không phải từ nơi bạn mong muốn.

Ngay cả Đức Phật, sau khi giác ngộ, vẫn tiếp tục học hỏi và thích nghi. Khiêm tốn không phải là điểm đến—đó là tư thế bạn duy trì suốt hành trình.`,
    audio_url: '/audio/buddhism/humility-vi.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-hum-vi-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  // ============================================
  // DAY 7: PEACE (Saturday)
  // ============================================
  
  {
    id: 'bud-peace-en',
    theme_id: '7',
    religion: 'buddhism',
    language: 'en',
    original_text: 'Peace comes from within. Do not seek it without.',
    original_source: 'Attributed to the Buddha',
    friendly_text: `We spend our lives rearranging external circumstances, convinced that if we could just get the right job, the right relationship, the right amount of money, peace would follow. The Buddha's teaching inverts this completely: peace is not found by changing the world, but by changing your relationship to it.

This isn't about giving up or being passive. You can still work to improve your life and the lives of others. But you stop making your inner peace contingent on external outcomes. You find the stillness at your center and act from there, rather than acting frantically in hopes of eventually finding stillness.

Think about a moment when you felt genuinely at peace. Maybe watching a sunset, or holding a sleeping child, or sitting quietly with a good friend. The external circumstances weren't that unusual. What was different was your mind—open, unhurried, fully present. That's always available to you.

The practice is simple but not easy: return to the present moment, over and over. When your mind races to the future with worry or drags back to the past with regret, gently bring it home to now. Feel your breath. Notice your surroundings. This moment, right now, is actually okay. It's only our thoughts about past and future that disturb our peace.

You carry within you a vast stillness that circumstances cannot touch. Every meditation, every moment of presence, is a reminder of who you really are beneath the noise.`,
    audio_url: '/audio/buddhism/peace-en.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-peace-${i}/800/600`),
    created_at: new Date().toISOString()
  },

  {
    id: 'bud-peace-vi',
    theme_id: '7',
    religion: 'buddhism',
    language: 'vi',
    original_text: 'Bình an đến từ bên trong. Đừng tìm kiếm nó ở bên ngoài.',
    original_source: 'Truyền thống ghi cho Đức Phật',
    friendly_text: `Chúng ta dành cuộc đời sắp xếp lại hoàn cảnh bên ngoài, tin rằng nếu chúng ta có thể có được công việc đúng, mối quan hệ đúng, số tiền đúng, bình an sẽ theo sau. Lời dạy của Đức Phật đảo ngược điều này hoàn toàn: bình an không được tìm thấy bằng cách thay đổi thế giới, mà bằng cách thay đổi mối quan hệ của bạn với nó.

Đây không phải là về việc từ bỏ hay thụ động. Bạn vẫn có thể làm việc để cải thiện cuộc sống của bạn và cuộc sống của người khác. Nhưng bạn ngừng làm cho sự bình an nội tâm của bạn phụ thuộc vào kết quả bên ngoài. Bạn tìm thấy sự tĩnh lặng ở trung tâm của bạn và hành động từ đó, thay vì hành động cuồng loạn với hy vọng cuối cùng tìm thấy sự tĩnh lặng.

Hãy nghĩ về một khoảnh khắc khi bạn cảm thấy thực sự bình an. Có thể là ngắm hoàng hôn, hay ôm một đứa trẻ đang ngủ, hay ngồi yên lặng với một người bạn tốt. Hoàn cảnh bên ngoài không có gì đặc biệt. Điều khác biệt là tâm trí của bạn—mở, không vội vàng, hoàn toàn hiện diện. Điều đó luôn có sẵn cho bạn.

Thực hành đơn giản nhưng không dễ dàng: trở về khoảnh khắc hiện tại, lặp đi lặp lại. Khi tâm trí của bạn chạy đến tương lai với lo lắng hay kéo về quá khứ với hối tiếc, nhẹ nhàng đưa nó về nhà với bây giờ. Cảm nhận hơi thở của bạn. Chú ý xung quanh bạn. Khoảnh khắc này, ngay bây giờ, thực sự ổn. Chỉ có những suy nghĩ của chúng ta về quá khứ và tương lai mới làm xáo trộn sự bình an của chúng ta.

Bạn mang trong mình một sự tĩnh lặng bao la mà hoàn cảnh không thể chạm tới. Mỗi lần thiền định, mỗi khoảnh khắc hiện diện, là một lời nhắc nhở về bạn thực sự là ai bên dưới tiếng ồn.`,
    audio_url: '/audio/buddhism/peace-vi.mp3',
    images: Array.from({ length: 30 }, (_, i) => `https://picsum.photos/seed/bud-peace-vi-${i}/800/600`),
    created_at: new Date().toISOString()
  },
]

export const DEMO_CONTENT = {
  themes: THEMES,
  content: CONTENT_DATA
}
