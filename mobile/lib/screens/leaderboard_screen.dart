import 'package:flutter/material.dart';

class LeaderboardScreen extends StatelessWidget {
  const LeaderboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final users = [
      {'name': 'EcoWarrior99', 'points': 4500},
      {'name': 'GreenCitizen', 'points': 3420},
      {'name': 'RecyclePro', 'points': 2900},
      {'name': 'EarthLover', 'points': 2100},
      {'name': 'You', 'points': 1450, 'isMe': true},
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text('Leaderboard'),
        backgroundColor: const Color(0xFF161B28),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            const Padding(
              padding: EdgeInsets.symmetric(vertical: 20),
              child: Text(
                'Top Citizens This Month',
                style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: Color(0xFF00E676)),
              ),
            ),
            Expanded(
              child: ListView.builder(
                itemCount: users.length,
                itemBuilder: (context, index) {
                  final user = users[index];
                  final isMe = user['isMe'] == true;
                  return Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    decoration: BoxDecoration(
                      color: isMe ? const Color(0xFF00B0FF).withOpacity(0.1) : const Color(0xFF161B28),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: isMe ? const Color(0xFF00B0FF) : Colors.transparent),
                    ),
                    child: ListTile(
                      leading: CircleAvatar(
                        backgroundColor: index < 3 ? const Color(0xFF00E676) : Colors.grey[800],
                        child: Text('${index + 1}', style: const TextStyle(color: Colors.black, fontWeight: FontWeight.bold)),
                      ),
                      title: Text(user['name'] as String, style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.white)),
                      trailing: Text('${user['points']} pts', style: const TextStyle(color: Color(0xFF00E676), fontWeight: FontWeight.bold)),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
