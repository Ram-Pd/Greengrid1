import 'package:flutter/material.dart';

class ClassificationScreen extends StatefulWidget {
  const ClassificationScreen({super.key});

  @override
  State<ClassificationScreen> createState() => _ClassificationScreenState();
}

class _ClassificationScreenState extends State<ClassificationScreen> {
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    // Simulate AI API Call
    Future.delayed(const Duration(seconds: 2), () {
      setState(() => _isLoading = false);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('AI Classification'),
        backgroundColor: const Color(0xFF161B28),
      ),
      body: Center(
        child: _isLoading
            ? Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: const [
                  CircularProgressIndicator(color: Color(0xFF00E676)),
                  SizedBox(height: 20),
                  Text('Analyzing waste using AI...', style: TextStyle(color: Colors.white70)),
                ],
              )
            : Padding(
                padding: const EdgeInsets.all(24.0),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    const Icon(Icons.check_circle, size: 80, color: Color(0xFF00E676)),
                    const SizedBox(height: 20),
                    const Text('Plastic Bottle', style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold, color: Colors.white)),
                    const SizedBox(height: 8),
                    const Text('Confidence: 94%', style: TextStyle(fontSize: 16, color: Color(0xFF00B0FF))),
                    const SizedBox(height: 32),
                    Container(
                      padding: const EdgeInsets.all(20),
                      decoration: BoxDecoration(
                        color: const Color(0xFF161B28),
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: const Color(0xFF00B0FF).withOpacity(0.3)),
                      ),
                      child: const Text(
                        'Instruction: Place this item in the Blue Recyclable Bin. Make sure to crush it to save space!',
                        textAlign: TextAlign.center,
                        style: TextStyle(fontSize: 16, color: Colors.white),
                      ),
                    ),
                    const SizedBox(height: 40),
                    ElevatedButton(
                      onPressed: () => Navigator.pop(context),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF00E676),
                        foregroundColor: Colors.black,
                        padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 16),
                      ),
                      child: const Text('Done & claim +10 EcoPoints'),
                    ),
                  ],
                ),
              ),
      ),
    );
  }
}
