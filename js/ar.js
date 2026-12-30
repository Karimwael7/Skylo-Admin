// Arabic. The shop is written in English; when a shopper presses the button in the footer, every text on the page is looked up here and replaced.
// The owner changes any line, and adds the missing ones, in the admin under Arabic. Those are saved in settings.arabic.words and win over this list.
// One line is: English == Arabic. {a} stands for a changing part, such as a price. Upper and lower case do not matter.
const ARABIC={on:true,label:'العربية',words:[]};
const AR=`
LE {n} == {n} ج.م
−LE {n} == −{n} ج.م
Save LE {n} == وفّر {n} ج.م
Shop == المتجر
Help == المساعدة
Follow == تابعنا
Home == الرئيسية
All products == كل المنتجات
All == الكل
Our story == حكايتنا
Track your order == تتبّع طلبك
Call {a} == اتصل بنا {a}
Email us == راسلنا بالبريد
Questions about your size or your order? == عندك سؤال عن مقاسك أو طلبك؟
Message us on WhatsApp == راسلنا على واتساب
Ask us on WhatsApp == اسألنا على واتساب
Back to top == العودة لأعلى
Back == رجوع
Skip to content == انتقل إلى المحتوى
Menu == القائمة
Search == بحث
Close == إغلاق
Bag, {n} items == الحقيبة، {n} قطعة
{a} home == {a}، الصفحة الرئيسية
New in == وصل حديثًا
Sale == التخفيضات
New == جديد
Sold out == نفدت الكمية
View all == عرض الكل
View details == عرض التفاصيل
Quick add == إضافة سريعة
No photo yet == لا توجد صورة بعد
Add {a} to bag == أضف {a} إلى الحقيبة
Show {a} == اعرض {a}
{n} colours: == {n} ألوان:
{n} styles == {n} موديلات
1 style == موديل واحد
{n} products == {n} منتجات
1 product == منتج واحد
Shop {a} == تسوّق {a}
{a}, in {b}. == {a}، بلون {b}.
Results for “{a}” == نتائج البحث عن «{a}»
Size == المقاس
Colour == اللون
Sort by == الترتيب
Newest == الأحدث
Price, low to high == السعر، من الأقل إلى الأعلى
Price, high to low == السعر، من الأعلى إلى الأقل
Name, A to Z == الاسم، أ إلى ي
In stock only == المتوفر فقط
Clear == مسح
Clear filters == مسح الاختيارات
Nothing matches yet == لا يوجد ما يطابق اختيارك
Try another size or colour, or clear the filters to see everything. == جرّب مقاسًا أو لونًا آخر، أو امسح الاختيارات لترى كل شيء.
Search hoodies, tees, colours == ابحث عن هودي أو لون
No matches. Try “hoodie” or “black”. == لا توجد نتائج. جرّب «هودي» أو «أسود».
This product is no longer available == هذا المنتج لم يعد متاحًا
This page does not exist == هذه الصفحة غير موجودة
Have a look at everything else we have in stock. == شاهد كل ما لدينا من قطع متوفرة.
Go to the shop == اذهب إلى المتجر
Size guide == دليل المقاسات
Only {n} left in this size == باقي {n} فقط من هذا المقاس
Choose a size first == اختر المقاس أولًا
Add to bag == أضف إلى الحقيبة
Buy it now == اشترِ الآن
Fewer == أقل
More == أكثر
Photos == الصور
Photo {n} of {m} == صورة {n} من {m}
Photo {n} == صورة {n}
Pause the photos == إيقاف حركة الصور
Previous == السابق
Next == التالي
Fabric and fit == القماش والقَصّة
Delivery == التوصيل
Payment == الدفع
Questions == الأسئلة
The fee depends on your governorate and shows at checkout. == تختلف المصاريف حسب محافظتك وتظهر عند إتمام الطلب.
{a}. Otherwise from {b}, depending on your governorate. == {a}. وفي غير ذلك تبدأ المصاريف من {b} حسب محافظتك.
Not sure about your size or your order? == غير متأكد من مقاسك أو طلبك؟
Goes well with it == يليق معه
Pay by {a} == الدفع عن طريق {a}
Choose how at checkout. == اختر الطريقة عند إتمام الطلب.
Pay the courier when your order arrives. == ادفع للمندوب عند وصول طلبك.
Pay the courier when your parcel arrives. == ادفع للمندوب عند وصول الطرد.
You get the details at checkout. == تظهر لك التفاصيل عند إتمام الطلب.
Delivery across Egypt == توصيل لكل مصر
To every governorate == لجميع المحافظات
To every governorate. == لجميع المحافظات.
Delivery to your door == توصيل حتى باب بيتك
Choose your governorate at checkout == اختر محافظتك عند إتمام الطلب
Choose your governorate at checkout. == اختر محافظتك عند إتمام الطلب.
Cash on delivery == الدفع عند الاستلام
Pay when your order arrives == ادفع عند وصول طلبك
InstaPay == إنستاباي
InstaPay, == إنستاباي،
Cash on delivery. Pay the courier when your parcel arrives. == الدفع عند الاستلام. ادفع للمندوب عند وصول الطرد.
. Transfer to {a} and we confirm by phone. == . حوّل إلى {a} ونؤكد معك هاتفيًا.
InstaPay. Transfer to {a} and we confirm by phone. == إنستاباي. حوّل إلى {a} ونؤكد معك هاتفيًا.
. We send you the transfer details by phone. == . نرسل لك تفاصيل التحويل على هاتفك.
Card == بطاقة
Transfer to {a} and we confirm by phone. == حوّل إلى {a} ونؤكد معك هاتفيًا.
We send you the transfer details by phone. == نرسل لك تفاصيل التحويل على هاتفك.
Something else? == سؤال آخر؟
Your bag == حقيبتك
Your bag is empty. == حقيبتك فارغة.
Your bag is empty == حقيبتك فارغة
Start shopping == ابدأ التسوق
Subtotal == المجموع
Delivery is worked out at checkout. == تُحسب مصاريف التوصيل عند إتمام الطلب.
Checkout == إتمام الطلب
Remove == حذف
See full details == عرض كل التفاصيل
Only {n} of these left, and {m} already in your bag. == باقي {n} فقط، ومنها {m} في حقيبتك.
Only {n} of these left. == باقي {n} فقط.
Add something you like and come back here to check out. == أضف ما يعجبك ثم عد إلى هنا لإتمام الطلب.
Contact == بيانات التواصل
Full name == الاسم بالكامل
Mobile number == رقم الموبايل
Email == البريد الإلكتروني
(optional) == (اختياري)
Governorate == المحافظة
Choose == اختر
City or area == المدينة أو المنطقة
Street, building, floor, apartment == الشارع، العمارة، الدور، الشقة
Note for the courier == ملاحظة للمندوب
Arrives in {a}. == يصل خلال {a}.
Your order == طلبك
Discount code == كود الخصم
Discount {a} == خصم {a}
Apply == تطبيق
Choose governorate == اختر المحافظة
Free == مجاني
Included == ضمن الطلب
Total == الإجمالي
Place order == تأكيد الطلب
Placing your order… == جارٍ تسجيل طلبك…
No payment method is switched on. Please contact us to order. == لا توجد طريقة دفع متاحة الآن. تواصل معنا لإتمام الطلب.
By placing your order you agree to our == بتأكيد طلبك فأنت توافق على
and == و
Copy == نسخ
Copied == تم النسخ
Change photo == تغيير الصورة
We could not open this photo. Try a screenshot, or a JPG or PNG photo. == لم نتمكن من فتح هذه الصورة. جرّب لقطة شاشة أو صورة JPG أو PNG.
Enter your full name == اكتب اسمك بالكامل
Enter an 11-digit Egyptian mobile number, like 0100 123 4567 == اكتب رقم موبايل مصري من 11 رقمًا، مثل 01001234567
Check this email address == راجع عنوان البريد
Choose your governorate == اختر محافظتك
Enter your city or area == اكتب مدينتك أو منطقتك
Enter your street and building == اكتب الشارع ورقم العمارة
This code is not valid == هذا الكود غير صحيح
{a} applied == تم تطبيق {a}
This code needs an order of at least {a} == يحتاج هذا الكود إلى طلب بقيمة {a} على الأقل
We could not check this code. Try again. == لم نتمكن من التحقق من الكود. حاول مرة أخرى.
Something in your bag is no longer available. == قطعة في حقيبتك لم تعد متاحة.
This reward was already used. Check the new total, then place your order again. == استُخدمت هذه المكافأة من قبل. راجع الإجمالي الجديد ثم أكّد طلبك مرة أخرى.
A price in your bag has just changed. Check the new total, then place your order again. == تغيّر سعر قطعة في حقيبتك الآن. راجع الإجمالي الجديد ثم أكّد طلبك مرة أخرى.
{a} ({b}) has only {n} left. Update your bag to continue. == باقي {n} فقط من {a} ({b}). عدّل حقيبتك للمتابعة.
{a} ({b}) just sold out. == نفدت للتو {a} ({b}).
We could not place your order. Check your connection and try again. == لم نتمكن من تسجيل طلبك. تحقق من الاتصال وحاول مرة أخرى.
{a} If you already sent the money, contact us on {b} and we will sort it out. == {a} إذا كنت قد حوّلت المبلغ بالفعل، تواصل معنا على {b} وسنحل الأمر.
{a} If you already sent the money, contact us and we will sort it out. == {a} إذا كنت قد حوّلت المبلغ بالفعل، تواصل معنا وسنحل الأمر.
Cash on delivery. Have {a} ready for the courier. == الدفع عند الاستلام. جهّز {a} للمندوب.
InstaPay. Transfer {a} to {b} and we confirm by phone. == إنستاباي. حوّل {a} إلى {b} ونؤكد معك هاتفيًا.
InstaPay, {a}. We send you the transfer details by phone. == إنستاباي، {a}. نرسل لك تفاصيل التحويل على هاتفك.
InstaPay, {a}. {b} == إنستاباي، {a}. {b}
Thank you, {a} == شكرًا يا {a}
Order {a} == الطلب {a}
Your order number is == رقم طلبك هو
. We will call == . سنتصل بك على
to confirm it. == لتأكيده.
Placed on {a}. == سُجّل في {a}.
Received == تم الاستلام
Packed == تم التجهيز
On the way == في الطريق
Delivered == تم التوصيل
This order was cancelled. == أُلغي هذا الطلب.
Delivering to == التوصيل إلى
Keep shopping == تابع التسوق
Enter your order number and the mobile number you used at checkout. == اكتب رقم الطلب ورقم الموبايل الذي استخدمته عند الشراء.
Order number == رقم الطلب
Find my order == ابحث عن طلبي
We could not find an order with that number and phone. == لم نجد طلبًا بهذا الرقم وهذا الموبايل.
We could not check right now. Try again in a moment. == لم نتمكن من البحث الآن. حاول بعد لحظات.
Phone or email == الموبايل أو البريد
Phone number or email == رقم الموبايل أو البريد الإلكتروني
Sign up == اشترك
You are on the list. == تم تسجيلك في القائمة.
Enter your phone number or email. == اكتب رقم الموبايل أو البريد الإلكتروني.
That did not go through. Try again in a moment. == لم يتم الإرسال. حاول بعد لحظات.
Loading… == جارٍ التحميل…
Opening soon == نفتح قريبًا
We are getting the shop ready. Come back in a little while. == نجهّز المتجر الآن. عُد إلينا بعد قليل.
We cannot reach the shop == لا يمكن الوصول إلى المتجر
Check your connection and refresh the page. == تحقق من الاتصال وأعد تحميل الصفحة.
Still connecting == ما زلنا نتصل
This is taking longer than usual. The shop will open as soon as it connects, or you can refresh the page. == يستغرق الأمر وقتًا أطول من المعتاد. سيفتح المتجر فور الاتصال، أو أعد تحميل الصفحة.
Stamped == مختوم
Empty == فارغ
cm == سم
kg == كجم
Type your height in cm, for example 175. == اكتب طولك بالسنتيمتر، مثل 175.
Type your weight in kg, for example 75. == اكتب وزنك بالكيلوجرام، مثل 75.
{a}, {b}: view {n} == {a}، {b}: صورة {n}
{a} in {b}, view {n} == {a} بلون {b}، صورة {n}
{a} × {n} == {a} × {n}
Free delivery == توصيل مجاني
Free delivery × {n} == توصيل مجاني × {n}
Buy {pieces}, get free delivery == اشترِ {pieces} قطع والتوصيل مجاني
Free delivery from {amount} == توصيل مجاني للطلبات من {amount}
Applied automatically at checkout == يُطبّق تلقائيًا عند إتمام الطلب
Add {left} more piece to get *free delivery* == أضف {left} قطعة لتحصل على *توصيل مجاني*
Add {left} more pieces to get *free delivery* == أضف {left} قطع لتحصل على *توصيل مجاني*
Add {left} more to get *free delivery* == أضف {left} لتحصل على *توصيل مجاني*
You unlocked *free delivery* == حصلت على *توصيل مجاني*
Free shipping on orders above1500 EGP == توصيل مجاني للطلبات فوق 1500 ج.م
Free shipping on orders above 1500 EGP == توصيل مجاني للطلبات فوق 1500 ج.م
{percent}% off == خصم {percent}%
InstaPay discount == خصم إنستاباي
Pay with InstaPay and save {amount} == ادفع بإنستاباي ووفّر {amount}
The InstaPay discount cannot be used together with a discount code. == لا يمكن الجمع بين خصم إنستاباي وكود الخصم.
Send your payment == أرسل المبلغ
Transfer {amount} in the InstaPay app to: == حوّل {amount} من تطبيق إنستاباي إلى:
Transfer == حوّل
in the InstaPay app to: == من تطبيق إنستاباي إلى:
Then attach a screenshot of the transfer. == ثم أرفق لقطة شاشة للتحويل.
Choose your governorate first, so we can show the exact amount to transfer. == اختر محافظتك أولًا لنعرض لك المبلغ المطلوب بالضبط.
Attach screenshot == أرفق لقطة الشاشة
Screenshot attached == تم إرفاق لقطة الشاشة
Attach the screenshot of your transfer == أرفق لقطة شاشة التحويل
We have your screenshot and will check the transfer. == وصلتنا لقطة الشاشة وسنراجع التحويل.
Find your size == اعرف مقاسك
Tell us your height and weight and we suggest the size to choose. == اكتب طولك ووزنك ونقترح عليك المقاس المناسب.
Height == الطول
Weight == الوزن
How do you like it to fit? == كيف تحب أن يكون المقاس؟
Snug == مضبوط
True to size == عادي
Relaxed == واسع
Find my size == اعرف مقاسي
This should be your size == هذا هو مقاسك المناسب
This is the closest size we have for you == هذا أقرب مقاس لدينا لك
Choose size {size} == اختر مقاس {size}
Choose {size} in {colour} == اختر {size} بلون {colour}
{size} is sold out in {colour} right now. == مقاس {size} بلون {colour} غير متوفر الآن.
My size == مقاسي
Size chart == جدول المقاسات
We do not save your height or weight. == لا نحتفظ بطولك أو وزنك.
Your Skylo card == بطاقة سكايلو
Your Skylo loyality card == بطاقة ولاء سكايلو
Your Skylo loyalty card == بطاقة ولاء سكايلو
{n} of {goal} == {n} من {goal}
1 more piece to reach: {reward} == قطعة واحدة وتحصل على: {reward}
{left} more pieces to reach: {reward} == {left} قطع وتحصل على: {reward}
Ready for your next order: {rewards} == جاهزة لطلبك القادم: {rewards}
A stamp counts once your order is delivered. == يُحسب الختم بعد توصيل طلبك.
{reward} from your Skylo card == {reward} من بطاقة سكايلو
Use my reward: {reward} == استخدم مكافأتي: {reward}
We confirm it when we call you. == نؤكدها معك عند الاتصال بك.
One piece in this order is free, up to {amount}. We confirm it when we call you. == قطعة واحدة من هذا الطلب مجانية حتى {amount}. نؤكدها معك عند الاتصال بك.
Small gift == هدية صغيرة
Free piece == قطعة مجانية
Up close == عن قرب
The front == من الأمام
The back == من الخلف
Pocket and cuffs == الجيب والأساور
See this piece == شاهد القطعة
Sizes: {sizes} == المقاسات: {sizes}
Sold out for now == نفدت حاليًا
You are invited == أنت مدعو
Skylo Studios == ستوديو سكايلو
requests the pleasure of your company at the opening of == يتشرف بدعوتكم لحضور افتتاح
Drop {n} == الإصدار {n}
At {a}, Cairo time == الساعة {a} بتوقيت القاهرة
Date to be announced == يُعلن الموعد قريبًا
Online, at our shop == أونلاين، في متجرنا
Days == يوم
Hours == ساعة
Minutes == دقيقة
Seconds == ثانية
Leave your phone or email and we tell you when the doors open. == اترك رقمك أو بريدك ونخبرك عندما تُفتح الأبواب.
Tell me first == أخبروني أولًا
Your name is on the list. == اسمك في القائمة.
The doors are open == الأبواب مفتوحة
Come in == تفضّل بالدخول
Open the invitation == افتح الدعوة
The family album == ألبوم العائلة
You, in Skylo. == أنتم، في سكايلو.
Wearing {a} == يرتدي {a}
Drop 01, The Living Room == الإصدار 01، الصالون
Old Cairo. == القاهرة زمان.
New generation. == وجيل جديد.
Old Cairo. New generation. == القاهرة زمان. وجيل جديد.
The elegance of old Cairo, in the clothes we actually wear. == أناقة القاهرة القديمة، في الملابس التي نلبسها فعلًا.
Shop new in == تسوّق الجديد
They had the taste. == هم كان عندهم الذوق.
We have the hoodies. == ونحن عندنا الهوديز.
They had the taste. We have the hoodies. == هم كان عندهم الذوق. ونحن عندنا الهوديز.
Our grandparents dressed up just to go out for coffee. We grew up in their living rooms, then we went out in hoodies. Skylo is where the two meet. == أجدادنا كانوا يتأنقون لمجرد الخروج لشرب القهوة. كبرنا في صالوناتهم، ثم خرجنا بالهوديز. سكايلو هو المكان الذي يلتقي فيه الاثنان.
One order can have up to 10 different lines. Please split it into two orders. == يمكن أن يحتوي الطلب الواحد على 10 أصناف مختلفة كحد أقصى. من فضلك قسّمه إلى طلبين.
One order can have up to {n} different products. Please split it into two orders. == يمكن أن يحتوي الطلب الواحد على {n} منتجات مختلفة كحد أقصى. من فضلك قسّمه إلى طلبين.
Then == زمان
Now == الآن
Pressed shirts == قمصان مكوية
Heavy hoodies == هوديز ثقيلة
The telephone in the hall == تليفون الصالة
The phone in your pocket == الموبايل في جيبك
A portrait at the studio == صورة في الاستوديو
A photo in the mirror == صورة في المرآة
Coffee downtown == قهوة وسط البلد
Still coffee downtown == ما زالت قهوة وسط البلد
Read our story == اقرأ حكايتنا
It rang and the whole house ran. Not for sale. == كان يرن فيجري البيت كله. ليس للبيع.
The good sweets == حلويات الضيوف
They only came out for guests. Not for sale. == لا تظهر إلا للضيوف. ليست للبيع.
Shop by category == تسوّق حسب النوع
Hoodies == هوديز
Hoodie == هودي
Fresh off the line. == من حبل الغسيل مباشرة.
Heavy hoodies, hung where Cairo has always dried its best clothes. == هوديز ثقيلة، معلّقة حيث نشرت القاهرة دائمًا أجمل ملابسها.
Shop hoodies == تسوّق الهوديز
More from Skylo == المزيد من سكايلو
The drops == الإصدارات
The Living Room == الصالون
The Studio Portrait == صورة الاستوديو
The Downtown Café == مقهى وسط البلد
Out now == متاح الآن
Coming next == القادم
Later == لاحقًا
Before you order == قبل أن تطلب
Buying facts == معلومات الشراء
Hear about new pieces first == اعرف الجديد قبل الجميع
Sign me up == سجّلني
Atelier Cairo Hoodie == هودي أتيليه كايرو
Cairo Atelier Hoodie == هودي كايرو أتيليه
Originals Badge Hoodie == هودي أوريجينالز بادج
Originals Classic Hoodie == هودي أوريجينالز كلاسيك
Originals Script Hoodie == هودي أوريجينالز سكريبت
Originals Serif Hoodie == هودي أوريجينالز سيريف
Originals Signature Hoodie == هودي أوريجينالز سيجنتشر
Originals Varsity Hoodie == هودي أوريجينالز فارسيتي
Black == أسود
Grey == رمادي
White == أبيض
Green == أخضر
Cherry red == أحمر كرزي
Red == أحمر
Brown == بني
Burgundy == نبيتي
Light blue == أزرق فاتح
Blue == أزرق
Navy == كحلي
Beige == بيج
Cream == كريمي
Cairo == القاهرة
Giza == الجيزة
Alexandria == الإسكندرية
Qalyubia == القليوبية
Sharqia == الشرقية
Dakahlia == الدقهلية
Gharbia == الغربية
Monufia == المنوفية
Beheira == البحيرة
Kafr El Sheikh == كفر الشيخ
Damietta == دمياط
Port Said == بورسعيد
Ismailia == الإسماعيلية
Suez == السويس
Faiyum == الفيوم
Beni Suef == بني سويف
Minya == المنيا
Asyut == أسيوط
Sohag == سوهاج
Qena == قنا
Luxor == الأقصر
Aswan == أسوان
Red Sea == البحر الأحمر
Matrouh == مطروح
North Sinai == شمال سيناء
South Sinai == جنوب سيناء
New Valley == الوادي الجديد
Our grandparents dressed up to go out for coffee. Pressed shirts, polished shoes, a photo at the studio just because it was Thursday. == أجدادنا كانوا يتأنقون للخروج لشرب القهوة. قمصان مكوية، وأحذية لامعة، وصورة في الاستوديو لمجرد أن اليوم خميس.
We grew up in their living rooms. The carpet, the green telephone, the cassette that always played the same side. == كبرنا في صالوناتهم. السجادة، والتليفون الأخضر، وشريط الكاسيت الذي يعزف دائمًا الوجه نفسه.
Then we went out in hoodies. == ثم خرجنا بالهوديز.
Where the two meet == حيث يلتقي الاثنان
Skylo takes the colours of their homes and the elegance of their signatures, and cuts them big and heavy for the way we live now. == يأخذ سكايلو ألوان بيوتهم وأناقة توقيعاتهم، ويفصّلها واسعة وثقيلة لتناسب حياتنا اليوم.
Same city. Same pride. Different fit. == المدينة نفسها. الفخر نفسه. والمقاس مختلف.
Our first drop starts where we did: on the carpet, next to the telephone, in the light of a late afternoon. == يبدأ إصدارنا الأول من حيث بدأنا: على السجادة، بجوار التليفون، في ضوء العصر.
Terms of service == شروط الخدمة
Privacy policy == سياسة الخصوصية
These terms apply when you use this website or order from Skylo. Last updated 27 December 2026. == تسري هذه الشروط عند استخدامك لهذا الموقع أو طلبك من سكايلو. آخر تحديث 27 ديسمبر 2026.
When you place an order you see an order number, and the pieces are set aside for you. We may contact you on the phone number you gave us to confirm the order or arrange delivery. == عند تسجيل طلبك يظهر لك رقم الطلب وتُحجز القطع لك. قد نتواصل معك على رقم الهاتف الذي أعطيتنا إياه لتأكيد الطلب أو ترتيب التوصيل.
If we cannot send your order, for example because a piece is out of stock or the address cannot be reached, we will tell you and cancel it. == إذا تعذّر إرسال طلبك، مثلًا لنفاد قطعة أو صعوبة الوصول إلى العنوان، سنخبرك ونلغيه.
If you want to change or cancel an order, message us as soon as you can. We may not be able to change an order that is already on its way. == إذا أردت تعديل طلب أو إلغاءه، راسلنا في أقرب وقت. قد لا نتمكن من تعديل طلب خرج للتوصيل بالفعل.
Prices and payment == الأسعار والدفع
Prices are in Egyptian pounds. The delivery fee and the total are shown at checkout before you place your order. You pay with one of the methods offered at checkout. == الأسعار بالجنيه المصري. تظهر مصاريف التوصيل والإجمالي قبل تأكيد طلبك. تدفع بإحدى الطرق المتاحة عند إتمام الطلب.
A price can change at any time, but not for an order you have already placed. Discount codes can have a minimum order and can end without notice. == قد يتغير السعر في أي وقت، لكن ليس لطلب سجّلته بالفعل. قد يكون لأكواد الخصم حد أدنى للطلب وقد تنتهي دون إشعار.
We deliver in Egypt, to the address you give us. Please check your address and phone number before you order, and keep your phone on so the courier can reach you. Any delivery time we give is an estimate. == نوصّل داخل مصر إلى العنوان الذي تعطينا إياه. راجع عنوانك ورقم هاتفك قبل الطلب، واترك هاتفك مفتوحًا ليصل إليك المندوب. أي موعد توصيل نذكره هو موعد تقديري.
Returns and exchanges == الاسترجاع والاستبدال
If a piece arrives damaged, faulty or different from what you ordered, message us with your order number and a photo so we can put it right. == إذا وصلتك قطعة تالفة أو معيبة أو مختلفة عما طلبت، راسلنا برقم الطلب وصورة لنصلح الأمر.
You have the rights to return and exchange that Egyptian consumer protection law gives you. Nothing in these terms takes them away. == لك حقوق الاسترجاع والاستبدال التي يمنحها لك قانون حماية المستهلك المصري. ولا ينتقص منها أي شيء في هذه الشروط.
Photos and colours == الصور والألوان
We try to show every piece as it is. Colours can look a little different from one screen to another. == نحاول عرض كل قطعة كما هي. قد تختلف الألوان قليلًا من شاشة إلى أخرى.
Our content == محتوانا
The Skylo name, logo, designs and photos on this website belong to Skylo or are used with permission. Please do not copy or use them commercially without asking us. == اسم سكايلو وشعاره وتصميماته وصوره على هذا الموقع ملك لسكايلو أو مستخدمة بإذن. من فضلك لا تنسخها أو تستخدمها تجاريًا دون الرجوع إلينا.
Changes and law == التعديلات والقانون
We may update these terms. The version on this page when you order is the one that applies to that order. Egyptian law applies to these terms. == قد نحدّث هذه الشروط. النسخة الموجودة على هذه الصفحة وقت طلبك هي التي تسري عليه. ويسري القانون المصري على هذه الشروط.
Our contact details are at the bottom of every page. == بيانات التواصل معنا أسفل كل صفحة.
This page explains what Skylo collects when you use this website, and why. Last updated 27 December 2026. == توضح هذه الصفحة ما يجمعه سكايلو عند استخدامك لهذا الموقع، ولماذا. آخر تحديث 27 ديسمبر 2026.
When you order == عندما تطلب
We collect your name, phone number, governorate, city, address, what you ordered, and your email and note if you add them. We use these to prepare and deliver your order, to contact you about it, and to keep a record of our sales. == نجمع اسمك ورقم هاتفك ومحافظتك ومدينتك وعنوانك وما طلبته، وبريدك وملاحظتك إن أضفتهما. نستخدمها لتجهيز طلبك وتوصيله والتواصل معك بشأنه والاحتفاظ بسجل مبيعاتنا.
The courier who delivers your order receives the details needed to reach you. == يستلم المندوب الذي يوصل طلبك البيانات اللازمة للوصول إليك.
When you sign up for news == عندما تشترك في الأخبار
We keep the phone number or email you enter, and use it to tell you about new pieces. Message us at any time and we will remove it. == نحتفظ برقم الهاتف أو البريد الذي تكتبه ونستخدمه لإخبارك بالقطع الجديدة. راسلنا في أي وقت وسنحذفه.
When you track an order == عندما تتتبع طلبًا
We use the order number and phone number you enter to find your order. == نستخدم رقم الطلب ورقم الهاتف اللذين تكتبهما للعثور على طلبك.
When you browse == عندما تتصفح
We use Google Analytics to understand how the website is used, for example which pages are visited and from what kind of device. It uses cookies. You can block or delete cookies in your browser and the shop will still work. == نستخدم Google Analytics لنفهم كيف يُستخدم الموقع، مثل الصفحات التي تُزار ونوع الجهاز. وهو يستخدم ملفات تعريف الارتباط. يمكنك منعها أو حذفها من متصفحك وسيظل المتجر يعمل.
Your bag is saved in your own browser, so it is still there when you come back. Details of your last order are kept in your browser until you close it. == تُحفظ حقيبتك في متصفحك، فتجدها عند عودتك. وتبقى تفاصيل آخر طلب في متصفحك حتى تغلقه.
Where your details are kept == أين تُحفظ بياناتك
Orders and sign-ups are stored with Google Firebase, and the website is hosted by Vercel. The fonts load from Google. These companies process data for us, and their servers can be outside Egypt. == تُحفظ الطلبات والاشتراكات لدى Google Firebase، ويستضيف Vercel الموقع. وتُحمّل الخطوط من Google. تعالج هذه الشركات البيانات لصالحنا، وقد تكون خوادمها خارج مصر.
If you contact us on WhatsApp or Instagram, their own privacy policies apply too. == إذا تواصلت معنا عبر واتساب أو إنستجرام، تسري سياسات الخصوصية الخاصة بهما أيضًا.
We do not sell your details. == نحن لا نبيع بياناتك.
Your choices == اختياراتك
You can ask us what we hold about you, and ask us to correct or delete it. We may need to keep some order records where the law requires it. == يمكنك أن تسألنا عما نحتفظ به عنك، وأن تطلب تصحيحه أو حذفه. قد نحتاج إلى الاحتفاظ ببعض سجلات الطلبات حين يفرض القانون ذلك.
Changes and contact == التعديلات والتواصل
If we change this policy, the new version will appear on this page. To ask anything about your details, use the contact details at the bottom of every page. == إذا عدّلنا هذه السياسة ستظهر النسخة الجديدة على هذه الصفحة. للسؤال عن بياناتك استخدم بيانات التواصل أسفل كل صفحة.
`.trim().split('\n').map(l=>l.split(' == '));
const Lang={on:false,map:new Map(),pats:[],memo:new Map(),was:null,
  norm:t=>String(t).replace(/\s+/g,' ').trim().toLowerCase(),
  parts:t=>String(t).split(/(?:^|\s*)(?:[\n|*]+|# )\s*/).map(x=>x.trim()).filter(Boolean),
  // Reads the list above, then the owner's own lines
  build(words){const j=JSON.stringify(words||[]);if(j===this.was)return;this.was=j;this.map=new Map();this.memo=new Map();const P=new Map();
    const put=(e,a)=>{const k=this.norm(e);if(!k||!a)return;if(!/\{\w+\}/.test(k))return this.map.set(k,a.trim());
        const names=[],re=k.split(/\{(\w+)\}/).map((x,i)=>i%2?(names.push(x),'(.+?)'):x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('');P.set(k,{re:new RegExp('^'+re+'$','is'),names,a:a.trim(),n:k.replace(/\{\w+\}/g,'').length})};
    [...AR,...(words||[]).map(w=>[w.e,w.a])].forEach(([e,a])=>{if(!String(a||'').trim())return;put(e.replaceAll('*',''),a.replaceAll('*',''));const x=this.parts(e),y=this.parts(a);if(x.length>1&&x.length===y.length)x.forEach((p,i)=>put(p,y[i]))});
    this.pats=[...P.values()].sort((a,b)=>b.n-a.n)},
  // The Arabic for one text, or nothing if there is none
  find(t,deep=0){const k=this.norm(t);if(!/[a-z]/.test(k))return '';const m=this.map.get(k);if(m)return m;if(this.memo.has(k+deep))return this.memo.get(k+deep);let r='';
    if(deep<3){for(const p of this.pats){const x=String(t).replace(/\s+/g,' ').trim().match(p.re);if(!x)continue;const v={};let ok=true;p.names.forEach((n,i)=>{const s=x[i+1],f=this.find(s,deep+1);if(!f&&/[a-z]/i.test(s)&&s.split(' ').length>4)ok=false;v[n]=f||s});if(!ok)continue;r=p.a.replace(/\{(\w+)\}/g,(q,n)=>v[n]??q);break}
      if(!r)for(const [s,j] of [[', ','، '],[' or ',' أو '],[' and ',' و']]){const a=String(t).trim().split(s);if(a.length<2||a.length>12)continue;const b=a.map(x=>this.find(x,deep+1));if(b.some(Boolean)&&b.every((x,i)=>x||a[i].split(' ').length<3)){r=b.map((x,i)=>x||a[i]).join(j);break}}}
    this.memo.set(k+deep,r);return r},
  tr(t){if(!this.on||!t)return t;const f=this.find(t);return f?String(t).match(/^\s*/)[0]+f+String(t).match(/\s*$/)[0]:t},
  // The Arabic of a longer text with several lines, for the admin. Nothing if a line is missing
  full(t){const f=this.map.get(this.norm(String(t).replaceAll('*','')));if(f&&!/[\n|*]/.test(t))return f;const own=AR.find(x=>this.norm(x[0])===this.norm(t));if(own)return own[1];let ok=true;
    const r=String(t).split(/(\s*[\n|]+\s*(?:# )?|^# )/).map((x,i)=>{if(i%2||!/[a-z]/i.test(x))return x;const a=this.find(x);if(!a)ok=false;return a}).join('');return ok&&r!==t?r:''},
  ATT:['aria-label','placeholder','title','alt'],
  node(n){if(n.nodeType===3){if(!/[a-z]/i.test(n.data)||n.parentElement?.closest('[lang]:not(html),textarea,script,style,svg'))return;const a=this.tr(n.data);if(a!==n.data)n.data=a;return}
    if(n.nodeType!==1||n.closest('[lang]:not(html)'))return;const w=document.createTreeWalker(n,5);let x=n;while(x){if(x.nodeType===3)this.node(x);else this.ATT.forEach(k=>{const v=x.getAttribute(k);if(v&&/[a-z]/i.test(v)){const a=this.tr(v);if(a!==v)x.setAttribute(k,a)}});x=w.nextNode()}},
  // Everything that appears on the page later passes here before it is painted
  eye:null,watch(){this.eye??=new MutationObserver(ms=>{if(this.on)ms.forEach(m=>m.type==='childList'?m.addedNodes.forEach(n=>n.isConnected&&this.node(n)):this.node(m.target))});this.eye.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:this.ATT})},
  fonts(){if($('#ar-fonts'))return;const k=document.createElement('link');k.id='ar-fonts';k.rel='stylesheet';k.href='https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap';document.head.append(k)},
  want(){try{return localStorage.getItem('skylo-lang')==='ar'}catch(e){return false}},
  // Follows the shopper's choice, as long as the owner has Arabic switched on
  sync(s){const on=!!s?.arabic?.on&&this.want();if(on)this.build(s.arabic.words);if(on===this.on)return;this.on=on;this.dress();if(on)this.watch();else this.eye?.disconnect()},
  dress(on=this.on){const h=document.documentElement;h.lang=on?'ar':'en';h.dir=on?'rtl':'ltr';if(on)this.fonts()},
  pick(l){try{localStorage.setItem('skylo-lang',l)}catch(e){}}};
