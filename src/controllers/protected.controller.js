exports.getWelcome = (req, res) => res.status(200).json({ message: 'أهلاً بك في تطبيقنا' });

exports.getAccountSummary = (req, res) => res.status(200).json({ data: 'ملخص حسابك' });

exports.getAdminOverview = (req, res) => res.status(200).json({ data: 'إحصائيات الأدمن' });

exports.getAllUsers = (req, res) => res.status(200).json({ data: 'قائمة المستخدمين' });

exports.deleteUser = (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `تم حذف المستخدم ${id}` });
};