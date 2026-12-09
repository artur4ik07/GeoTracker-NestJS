/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 68.0, "minX": 0.0, "maxY": 2709.0, "series": [{"data": [[0.0, 68.0], [0.1, 96.0], [0.2, 121.0], [0.3, 132.0], [0.4, 139.0], [0.5, 150.0], [0.6, 158.0], [0.7, 165.0], [0.8, 173.0], [0.9, 183.0], [1.0, 192.0], [1.1, 199.0], [1.2, 210.0], [1.3, 221.0], [1.4, 232.0], [1.5, 240.0], [1.6, 245.0], [1.7, 257.0], [1.8, 263.0], [1.9, 276.0], [2.0, 289.0], [2.1, 300.0], [2.2, 314.0], [2.3, 331.0], [2.4, 351.0], [2.5, 363.0], [2.6, 376.0], [2.7, 390.0], [2.8, 408.0], [2.9, 421.0], [3.0, 435.0], [3.1, 443.0], [3.2, 449.0], [3.3, 456.0], [3.4, 460.0], [3.5, 465.0], [3.6, 471.0], [3.7, 475.0], [3.8, 481.0], [3.9, 492.0], [4.0, 500.0], [4.1, 506.0], [4.2, 512.0], [4.3, 519.0], [4.4, 533.0], [4.5, 541.0], [4.6, 544.0], [4.7, 547.0], [4.8, 554.0], [4.9, 556.0], [5.0, 560.0], [5.1, 564.0], [5.2, 570.0], [5.3, 576.0], [5.4, 576.0], [5.5, 579.0], [5.6, 580.0], [5.7, 582.0], [5.8, 584.0], [5.9, 587.0], [6.0, 588.0], [6.1, 590.0], [6.2, 593.0], [6.3, 595.0], [6.4, 598.0], [6.5, 599.0], [6.6, 601.0], [6.7, 602.0], [6.8, 603.0], [6.9, 605.0], [7.0, 606.0], [7.1, 607.0], [7.2, 608.0], [7.3, 609.0], [7.4, 610.0], [7.5, 612.0], [7.6, 613.0], [7.7, 615.0], [7.8, 615.0], [7.9, 616.0], [8.0, 618.0], [8.1, 619.0], [8.2, 620.0], [8.3, 620.0], [8.4, 621.0], [8.5, 622.0], [8.6, 622.0], [8.7, 624.0], [8.8, 625.0], [8.9, 626.0], [9.0, 627.0], [9.1, 627.0], [9.2, 628.0], [9.3, 630.0], [9.4, 631.0], [9.5, 632.0], [9.6, 633.0], [9.7, 634.0], [9.8, 634.0], [9.9, 635.0], [10.0, 636.0], [10.1, 636.0], [10.2, 637.0], [10.3, 638.0], [10.4, 639.0], [10.5, 640.0], [10.6, 641.0], [10.7, 643.0], [10.8, 643.0], [10.9, 644.0], [11.0, 644.0], [11.1, 645.0], [11.2, 646.0], [11.3, 647.0], [11.4, 648.0], [11.5, 649.0], [11.6, 650.0], [11.7, 650.0], [11.8, 651.0], [11.9, 652.0], [12.0, 652.0], [12.1, 653.0], [12.2, 654.0], [12.3, 654.0], [12.4, 655.0], [12.5, 656.0], [12.6, 656.0], [12.7, 656.0], [12.8, 657.0], [12.9, 657.0], [13.0, 658.0], [13.1, 659.0], [13.2, 660.0], [13.3, 660.0], [13.4, 661.0], [13.5, 661.0], [13.6, 661.0], [13.7, 662.0], [13.8, 663.0], [13.9, 663.0], [14.0, 664.0], [14.1, 664.0], [14.2, 665.0], [14.3, 665.0], [14.4, 666.0], [14.5, 667.0], [14.6, 667.0], [14.7, 668.0], [14.8, 669.0], [14.9, 669.0], [15.0, 670.0], [15.1, 671.0], [15.2, 671.0], [15.3, 672.0], [15.4, 672.0], [15.5, 673.0], [15.6, 674.0], [15.7, 674.0], [15.8, 675.0], [15.9, 675.0], [16.0, 676.0], [16.1, 676.0], [16.2, 677.0], [16.3, 677.0], [16.4, 677.0], [16.5, 678.0], [16.6, 679.0], [16.7, 679.0], [16.8, 680.0], [16.9, 680.0], [17.0, 681.0], [17.1, 682.0], [17.2, 682.0], [17.3, 683.0], [17.4, 683.0], [17.5, 684.0], [17.6, 684.0], [17.7, 685.0], [17.8, 686.0], [17.9, 686.0], [18.0, 686.0], [18.1, 687.0], [18.2, 688.0], [18.3, 688.0], [18.4, 688.0], [18.5, 689.0], [18.6, 690.0], [18.7, 691.0], [18.8, 691.0], [18.9, 692.0], [19.0, 692.0], [19.1, 693.0], [19.2, 693.0], [19.3, 694.0], [19.4, 695.0], [19.5, 695.0], [19.6, 696.0], [19.7, 696.0], [19.8, 697.0], [19.9, 698.0], [20.0, 698.0], [20.1, 698.0], [20.2, 699.0], [20.3, 699.0], [20.4, 699.0], [20.5, 700.0], [20.6, 700.0], [20.7, 701.0], [20.8, 701.0], [20.9, 701.0], [21.0, 702.0], [21.1, 702.0], [21.2, 703.0], [21.3, 703.0], [21.4, 704.0], [21.5, 704.0], [21.6, 705.0], [21.7, 705.0], [21.8, 706.0], [21.9, 707.0], [22.0, 707.0], [22.1, 708.0], [22.2, 708.0], [22.3, 709.0], [22.4, 709.0], [22.5, 710.0], [22.6, 710.0], [22.7, 710.0], [22.8, 711.0], [22.9, 712.0], [23.0, 712.0], [23.1, 713.0], [23.2, 713.0], [23.3, 714.0], [23.4, 714.0], [23.5, 715.0], [23.6, 715.0], [23.7, 716.0], [23.8, 716.0], [23.9, 716.0], [24.0, 717.0], [24.1, 718.0], [24.2, 718.0], [24.3, 719.0], [24.4, 720.0], [24.5, 720.0], [24.6, 721.0], [24.7, 721.0], [24.8, 722.0], [24.9, 722.0], [25.0, 723.0], [25.1, 724.0], [25.2, 724.0], [25.3, 725.0], [25.4, 725.0], [25.5, 725.0], [25.6, 726.0], [25.7, 727.0], [25.8, 728.0], [25.9, 729.0], [26.0, 730.0], [26.1, 730.0], [26.2, 730.0], [26.3, 731.0], [26.4, 732.0], [26.5, 732.0], [26.6, 733.0], [26.7, 734.0], [26.8, 734.0], [26.9, 736.0], [27.0, 736.0], [27.1, 737.0], [27.2, 738.0], [27.3, 738.0], [27.4, 739.0], [27.5, 739.0], [27.6, 740.0], [27.7, 740.0], [27.8, 741.0], [27.9, 741.0], [28.0, 742.0], [28.1, 743.0], [28.2, 744.0], [28.3, 745.0], [28.4, 746.0], [28.5, 746.0], [28.6, 747.0], [28.7, 748.0], [28.8, 748.0], [28.9, 749.0], [29.0, 749.0], [29.1, 750.0], [29.2, 751.0], [29.3, 751.0], [29.4, 751.0], [29.5, 752.0], [29.6, 752.0], [29.7, 753.0], [29.8, 753.0], [29.9, 754.0], [30.0, 754.0], [30.1, 754.0], [30.2, 755.0], [30.3, 755.0], [30.4, 756.0], [30.5, 756.0], [30.6, 757.0], [30.7, 757.0], [30.8, 757.0], [30.9, 758.0], [31.0, 758.0], [31.1, 759.0], [31.2, 759.0], [31.3, 760.0], [31.4, 760.0], [31.5, 760.0], [31.6, 761.0], [31.7, 761.0], [31.8, 761.0], [31.9, 762.0], [32.0, 763.0], [32.1, 763.0], [32.2, 763.0], [32.3, 764.0], [32.4, 765.0], [32.5, 765.0], [32.6, 765.0], [32.7, 766.0], [32.8, 766.0], [32.9, 767.0], [33.0, 767.0], [33.1, 768.0], [33.2, 768.0], [33.3, 768.0], [33.4, 769.0], [33.5, 769.0], [33.6, 769.0], [33.7, 770.0], [33.8, 771.0], [33.9, 771.0], [34.0, 772.0], [34.1, 772.0], [34.2, 773.0], [34.3, 773.0], [34.4, 774.0], [34.5, 774.0], [34.6, 774.0], [34.7, 775.0], [34.8, 775.0], [34.9, 775.0], [35.0, 776.0], [35.1, 776.0], [35.2, 776.0], [35.3, 777.0], [35.4, 777.0], [35.5, 778.0], [35.6, 778.0], [35.7, 779.0], [35.8, 779.0], [35.9, 780.0], [36.0, 780.0], [36.1, 780.0], [36.2, 781.0], [36.3, 781.0], [36.4, 782.0], [36.5, 782.0], [36.6, 783.0], [36.7, 783.0], [36.8, 784.0], [36.9, 784.0], [37.0, 784.0], [37.1, 785.0], [37.2, 785.0], [37.3, 786.0], [37.4, 786.0], [37.5, 786.0], [37.6, 787.0], [37.7, 787.0], [37.8, 788.0], [37.9, 788.0], [38.0, 788.0], [38.1, 789.0], [38.2, 789.0], [38.3, 789.0], [38.4, 789.0], [38.5, 790.0], [38.6, 790.0], [38.7, 790.0], [38.8, 791.0], [38.9, 791.0], [39.0, 791.0], [39.1, 792.0], [39.2, 792.0], [39.3, 792.0], [39.4, 793.0], [39.5, 793.0], [39.6, 794.0], [39.7, 794.0], [39.8, 794.0], [39.9, 794.0], [40.0, 795.0], [40.1, 795.0], [40.2, 796.0], [40.3, 796.0], [40.4, 796.0], [40.5, 797.0], [40.6, 797.0], [40.7, 797.0], [40.8, 798.0], [40.9, 798.0], [41.0, 799.0], [41.1, 799.0], [41.2, 799.0], [41.3, 799.0], [41.4, 800.0], [41.5, 800.0], [41.6, 801.0], [41.7, 801.0], [41.8, 801.0], [41.9, 802.0], [42.0, 802.0], [42.1, 802.0], [42.2, 802.0], [42.3, 803.0], [42.4, 803.0], [42.5, 803.0], [42.6, 803.0], [42.7, 804.0], [42.8, 804.0], [42.9, 805.0], [43.0, 805.0], [43.1, 805.0], [43.2, 806.0], [43.3, 806.0], [43.4, 806.0], [43.5, 807.0], [43.6, 807.0], [43.7, 808.0], [43.8, 808.0], [43.9, 808.0], [44.0, 808.0], [44.1, 809.0], [44.2, 809.0], [44.3, 809.0], [44.4, 810.0], [44.5, 810.0], [44.6, 810.0], [44.7, 811.0], [44.8, 811.0], [44.9, 811.0], [45.0, 812.0], [45.1, 812.0], [45.2, 812.0], [45.3, 812.0], [45.4, 813.0], [45.5, 813.0], [45.6, 813.0], [45.7, 814.0], [45.8, 814.0], [45.9, 814.0], [46.0, 814.0], [46.1, 815.0], [46.2, 815.0], [46.3, 815.0], [46.4, 815.0], [46.5, 816.0], [46.6, 816.0], [46.7, 816.0], [46.8, 817.0], [46.9, 817.0], [47.0, 817.0], [47.1, 818.0], [47.2, 818.0], [47.3, 818.0], [47.4, 819.0], [47.5, 819.0], [47.6, 819.0], [47.7, 820.0], [47.8, 820.0], [47.9, 820.0], [48.0, 820.0], [48.1, 821.0], [48.2, 821.0], [48.3, 821.0], [48.4, 822.0], [48.5, 822.0], [48.6, 822.0], [48.7, 823.0], [48.8, 823.0], [48.9, 824.0], [49.0, 824.0], [49.1, 824.0], [49.2, 825.0], [49.3, 825.0], [49.4, 825.0], [49.5, 825.0], [49.6, 826.0], [49.7, 826.0], [49.8, 826.0], [49.9, 827.0], [50.0, 827.0], [50.1, 827.0], [50.2, 827.0], [50.3, 828.0], [50.4, 828.0], [50.5, 828.0], [50.6, 829.0], [50.7, 829.0], [50.8, 829.0], [50.9, 829.0], [51.0, 830.0], [51.1, 830.0], [51.2, 830.0], [51.3, 831.0], [51.4, 831.0], [51.5, 831.0], [51.6, 832.0], [51.7, 832.0], [51.8, 832.0], [51.9, 832.0], [52.0, 833.0], [52.1, 833.0], [52.2, 833.0], [52.3, 834.0], [52.4, 834.0], [52.5, 834.0], [52.6, 834.0], [52.7, 835.0], [52.8, 835.0], [52.9, 835.0], [53.0, 836.0], [53.1, 836.0], [53.2, 836.0], [53.3, 837.0], [53.4, 837.0], [53.5, 837.0], [53.6, 838.0], [53.7, 838.0], [53.8, 839.0], [53.9, 839.0], [54.0, 839.0], [54.1, 840.0], [54.2, 840.0], [54.3, 840.0], [54.4, 840.0], [54.5, 841.0], [54.6, 841.0], [54.7, 841.0], [54.8, 842.0], [54.9, 842.0], [55.0, 842.0], [55.1, 843.0], [55.2, 843.0], [55.3, 843.0], [55.4, 844.0], [55.5, 844.0], [55.6, 844.0], [55.7, 844.0], [55.8, 845.0], [55.9, 845.0], [56.0, 845.0], [56.1, 845.0], [56.2, 846.0], [56.3, 846.0], [56.4, 846.0], [56.5, 847.0], [56.6, 847.0], [56.7, 847.0], [56.8, 848.0], [56.9, 848.0], [57.0, 848.0], [57.1, 848.0], [57.2, 849.0], [57.3, 849.0], [57.4, 849.0], [57.5, 850.0], [57.6, 850.0], [57.7, 850.0], [57.8, 850.0], [57.9, 851.0], [58.0, 851.0], [58.1, 852.0], [58.2, 852.0], [58.3, 853.0], [58.4, 853.0], [58.5, 853.0], [58.6, 853.0], [58.7, 854.0], [58.8, 854.0], [58.9, 855.0], [59.0, 855.0], [59.1, 855.0], [59.2, 856.0], [59.3, 856.0], [59.4, 856.0], [59.5, 856.0], [59.6, 857.0], [59.7, 857.0], [59.8, 857.0], [59.9, 858.0], [60.0, 858.0], [60.1, 858.0], [60.2, 859.0], [60.3, 859.0], [60.4, 859.0], [60.5, 860.0], [60.6, 860.0], [60.7, 860.0], [60.8, 861.0], [60.9, 861.0], [61.0, 861.0], [61.1, 862.0], [61.2, 862.0], [61.3, 862.0], [61.4, 862.0], [61.5, 863.0], [61.6, 863.0], [61.7, 864.0], [61.8, 864.0], [61.9, 864.0], [62.0, 865.0], [62.1, 865.0], [62.2, 865.0], [62.3, 865.0], [62.4, 866.0], [62.5, 866.0], [62.6, 867.0], [62.7, 867.0], [62.8, 867.0], [62.9, 868.0], [63.0, 868.0], [63.1, 868.0], [63.2, 869.0], [63.3, 869.0], [63.4, 869.0], [63.5, 870.0], [63.6, 870.0], [63.7, 870.0], [63.8, 871.0], [63.9, 871.0], [64.0, 871.0], [64.1, 872.0], [64.2, 872.0], [64.3, 873.0], [64.4, 873.0], [64.5, 873.0], [64.6, 874.0], [64.7, 874.0], [64.8, 875.0], [64.9, 875.0], [65.0, 875.0], [65.1, 875.0], [65.2, 876.0], [65.3, 876.0], [65.4, 876.0], [65.5, 876.0], [65.6, 877.0], [65.7, 877.0], [65.8, 878.0], [65.9, 878.0], [66.0, 878.0], [66.1, 879.0], [66.2, 879.0], [66.3, 879.0], [66.4, 880.0], [66.5, 880.0], [66.6, 880.0], [66.7, 881.0], [66.8, 881.0], [66.9, 882.0], [67.0, 882.0], [67.1, 882.0], [67.2, 883.0], [67.3, 883.0], [67.4, 884.0], [67.5, 884.0], [67.6, 885.0], [67.7, 885.0], [67.8, 885.0], [67.9, 886.0], [68.0, 886.0], [68.1, 887.0], [68.2, 887.0], [68.3, 887.0], [68.4, 888.0], [68.5, 888.0], [68.6, 888.0], [68.7, 889.0], [68.8, 890.0], [68.9, 890.0], [69.0, 891.0], [69.1, 891.0], [69.2, 891.0], [69.3, 892.0], [69.4, 892.0], [69.5, 892.0], [69.6, 893.0], [69.7, 893.0], [69.8, 893.0], [69.9, 894.0], [70.0, 894.0], [70.1, 895.0], [70.2, 895.0], [70.3, 895.0], [70.4, 896.0], [70.5, 896.0], [70.6, 897.0], [70.7, 897.0], [70.8, 898.0], [70.9, 898.0], [71.0, 898.0], [71.1, 899.0], [71.2, 899.0], [71.3, 900.0], [71.4, 900.0], [71.5, 901.0], [71.6, 901.0], [71.7, 901.0], [71.8, 902.0], [71.9, 902.0], [72.0, 903.0], [72.1, 903.0], [72.2, 903.0], [72.3, 904.0], [72.4, 904.0], [72.5, 904.0], [72.6, 905.0], [72.7, 905.0], [72.8, 906.0], [72.9, 906.0], [73.0, 906.0], [73.1, 907.0], [73.2, 907.0], [73.3, 908.0], [73.4, 908.0], [73.5, 908.0], [73.6, 909.0], [73.7, 909.0], [73.8, 910.0], [73.9, 910.0], [74.0, 910.0], [74.1, 911.0], [74.2, 912.0], [74.3, 912.0], [74.4, 913.0], [74.5, 913.0], [74.6, 913.0], [74.7, 914.0], [74.8, 914.0], [74.9, 914.0], [75.0, 915.0], [75.1, 915.0], [75.2, 915.0], [75.3, 916.0], [75.4, 916.0], [75.5, 916.0], [75.6, 917.0], [75.7, 917.0], [75.8, 918.0], [75.9, 918.0], [76.0, 918.0], [76.1, 919.0], [76.2, 919.0], [76.3, 919.0], [76.4, 920.0], [76.5, 920.0], [76.6, 921.0], [76.7, 921.0], [76.8, 922.0], [76.9, 923.0], [77.0, 923.0], [77.1, 924.0], [77.2, 924.0], [77.3, 924.0], [77.4, 925.0], [77.5, 925.0], [77.6, 926.0], [77.7, 926.0], [77.8, 926.0], [77.9, 926.0], [78.0, 927.0], [78.1, 927.0], [78.2, 928.0], [78.3, 928.0], [78.4, 928.0], [78.5, 928.0], [78.6, 929.0], [78.7, 929.0], [78.8, 930.0], [78.9, 930.0], [79.0, 931.0], [79.1, 931.0], [79.2, 932.0], [79.3, 932.0], [79.4, 932.0], [79.5, 933.0], [79.6, 933.0], [79.7, 934.0], [79.8, 934.0], [79.9, 934.0], [80.0, 935.0], [80.1, 936.0], [80.2, 936.0], [80.3, 936.0], [80.4, 937.0], [80.5, 937.0], [80.6, 938.0], [80.7, 938.0], [80.8, 938.0], [80.9, 939.0], [81.0, 939.0], [81.1, 940.0], [81.2, 940.0], [81.3, 940.0], [81.4, 941.0], [81.5, 941.0], [81.6, 942.0], [81.7, 943.0], [81.8, 943.0], [81.9, 944.0], [82.0, 944.0], [82.1, 944.0], [82.2, 945.0], [82.3, 945.0], [82.4, 946.0], [82.5, 947.0], [82.6, 947.0], [82.7, 948.0], [82.8, 948.0], [82.9, 949.0], [83.0, 949.0], [83.1, 950.0], [83.2, 950.0], [83.3, 951.0], [83.4, 952.0], [83.5, 952.0], [83.6, 953.0], [83.7, 954.0], [83.8, 955.0], [83.9, 956.0], [84.0, 956.0], [84.1, 956.0], [84.2, 957.0], [84.3, 957.0], [84.4, 958.0], [84.5, 958.0], [84.6, 958.0], [84.7, 959.0], [84.8, 959.0], [84.9, 960.0], [85.0, 960.0], [85.1, 961.0], [85.2, 961.0], [85.3, 961.0], [85.4, 962.0], [85.5, 963.0], [85.6, 964.0], [85.7, 964.0], [85.8, 965.0], [85.9, 965.0], [86.0, 966.0], [86.1, 966.0], [86.2, 967.0], [86.3, 968.0], [86.4, 968.0], [86.5, 969.0], [86.6, 969.0], [86.7, 970.0], [86.8, 971.0], [86.9, 972.0], [87.0, 972.0], [87.1, 973.0], [87.2, 973.0], [87.3, 974.0], [87.4, 974.0], [87.5, 975.0], [87.6, 976.0], [87.7, 976.0], [87.8, 977.0], [87.9, 978.0], [88.0, 979.0], [88.1, 980.0], [88.2, 980.0], [88.3, 982.0], [88.4, 983.0], [88.5, 984.0], [88.6, 984.0], [88.7, 985.0], [88.8, 985.0], [88.9, 986.0], [89.0, 987.0], [89.1, 988.0], [89.2, 988.0], [89.3, 989.0], [89.4, 990.0], [89.5, 990.0], [89.6, 991.0], [89.7, 992.0], [89.8, 993.0], [89.9, 994.0], [90.0, 995.0], [90.1, 996.0], [90.2, 997.0], [90.3, 997.0], [90.4, 998.0], [90.5, 999.0], [90.6, 999.0], [90.7, 1000.0], [90.8, 1001.0], [90.9, 1002.0], [91.0, 1002.0], [91.1, 1003.0], [91.2, 1004.0], [91.3, 1005.0], [91.4, 1006.0], [91.5, 1008.0], [91.6, 1009.0], [91.7, 1010.0], [91.8, 1011.0], [91.9, 1012.0], [92.0, 1013.0], [92.1, 1013.0], [92.2, 1014.0], [92.3, 1015.0], [92.4, 1015.0], [92.5, 1016.0], [92.6, 1018.0], [92.7, 1018.0], [92.8, 1021.0], [92.9, 1021.0], [93.0, 1023.0], [93.1, 1024.0], [93.2, 1026.0], [93.3, 1027.0], [93.4, 1029.0], [93.5, 1031.0], [93.6, 1032.0], [93.7, 1033.0], [93.8, 1034.0], [93.9, 1035.0], [94.0, 1037.0], [94.1, 1039.0], [94.2, 1041.0], [94.3, 1043.0], [94.4, 1045.0], [94.5, 1045.0], [94.6, 1046.0], [94.7, 1048.0], [94.8, 1050.0], [94.9, 1051.0], [95.0, 1052.0], [95.1, 1054.0], [95.2, 1056.0], [95.3, 1059.0], [95.4, 1061.0], [95.5, 1063.0], [95.6, 1064.0], [95.7, 1065.0], [95.8, 1066.0], [95.9, 1067.0], [96.0, 1068.0], [96.1, 1070.0], [96.2, 1072.0], [96.3, 1074.0], [96.4, 1077.0], [96.5, 1079.0], [96.6, 1084.0], [96.7, 1088.0], [96.8, 1094.0], [96.9, 1102.0], [97.0, 1108.0], [97.1, 1111.0], [97.2, 1113.0], [97.3, 1116.0], [97.4, 1118.0], [97.5, 1125.0], [97.6, 1128.0], [97.7, 1135.0], [97.8, 1139.0], [97.9, 1145.0], [98.0, 1148.0], [98.1, 1151.0], [98.2, 1155.0], [98.3, 1159.0], [98.4, 1169.0], [98.5, 1182.0], [98.6, 1189.0], [98.7, 1222.0], [98.8, 1246.0], [98.9, 1255.0], [99.0, 1278.0], [99.1, 1306.0], [99.2, 1327.0], [99.3, 1689.0], [99.4, 1905.0], [99.5, 2137.0], [99.6, 2301.0], [99.7, 2401.0], [99.8, 2456.0], [99.9, 2499.0], [100.0, 2709.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2104.0, "series": [{"data": [[0.0, 8.0], [600.0, 981.0], [700.0, 1466.0], [800.0, 2104.0], [900.0, 1365.0], [1000.0, 438.0], [1100.0, 125.0], [1200.0, 27.0], [1300.0, 12.0], [1400.0, 3.0], [1500.0, 1.0], [100.0, 70.0], [1600.0, 2.0], [1700.0, 2.0], [1800.0, 4.0], [1900.0, 3.0], [2000.0, 2.0], [2100.0, 5.0], [2300.0, 7.0], [2200.0, 4.0], [2400.0, 15.0], [2500.0, 4.0], [2600.0, 2.0], [2700.0, 1.0], [200.0, 69.0], [300.0, 44.0], [400.0, 89.0], [500.0, 179.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2700.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 52.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6697.0, "series": [{"data": [[0.0, 283.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6697.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 52.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 44.28462887200463, "minX": 1.79683998E12, "maxY": 50.0, "series": [{"data": [[1.7968401E12, 49.316024567280834], [1.79683998E12, 44.28462887200463], [1.79684004E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968401E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 181.93333333333334, "minX": 1.0, "maxY": 1169.0, "series": [{"data": [[2.0, 1156.0], [3.0, 1150.0], [4.0, 1155.0], [5.0, 1158.0], [6.0, 1159.0], [7.0, 578.6666666666667], [8.0, 1169.0], [9.0, 742.5], [10.0, 277.3076923076923], [11.0, 181.93333333333334], [12.0, 312.2307692307692], [13.0, 237.66666666666669], [14.0, 235.0769230769231], [15.0, 353.0], [16.0, 376.25], [17.0, 293.7142857142857], [18.0, 365.8666666666666], [19.0, 270.0], [20.0, 311.59999999999997], [21.0, 296.9], [22.0, 493.25], [23.0, 453.00000000000006], [24.0, 416.73333333333335], [25.0, 412.3636363636364], [26.0, 492.68749999999994], [27.0, 422.4], [28.0, 609.0], [29.0, 588.7692307692308], [30.0, 588.2857142857142], [31.0, 522.0], [32.0, 550.8888888888889], [33.0, 655.75], [34.0, 742.5], [35.0, 819.25], [36.0, 841.6428571428571], [37.0, 730.9285714285714], [38.0, 557.2222222222223], [39.0, 509.8125], [40.0, 562.4615384615385], [41.0, 598.2222222222222], [42.0, 708.0769230769231], [43.0, 763.1818181818181], [44.0, 741.7142857142857], [45.0, 686.909090909091], [46.0, 701.3333333333335], [47.0, 715.8571428571429], [48.0, 787.4444444444446], [49.0, 899.3], [50.0, 844.1535396874037], [1.0, 1156.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.43515358361775, 820.9512229806584]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 4990.416666666667, "minX": 1.79683998E12, "maxY": 481768.55, "series": [{"data": [[1.7968401E12, 244430.5], [1.79683998E12, 233512.38333333333], [1.79684004E12, 481768.55]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968401E12, 5223.75], [1.79683998E12, 4990.416666666667], [1.79684004E12, 10295.833333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968401E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 706.3752191700754, "minX": 1.79683998E12, "maxY": 873.8107202680063, "series": [{"data": [[1.7968401E12, 873.8107202680063], [1.79683998E12, 706.3752191700754], [1.79684004E12, 849.667422096317]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968401E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 706.3243717124485, "minX": 1.79683998E12, "maxY": 873.7911781127871, "series": [{"data": [[1.7968401E12, 873.7911781127871], [1.79683998E12, 706.3243717124485], [1.79684004E12, 849.6487252124654]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968401E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79683998E12, "maxY": 23.047875354107614, "series": [{"data": [[1.7968401E12, 0.0], [1.79683998E12, 11.29982466393924], [1.79684004E12, 23.047875354107614]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968401E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 68.0, "minX": 1.79683998E12, "maxY": 2709.0, "series": [{"data": [[1.7968401E12, 1201.0], [1.79683998E12, 1861.0], [1.79684004E12, 2709.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968401E12, 1029.8], [1.79683998E12, 912.0], [1.79684004E12, 1001.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968401E12, 1156.1599999999999], [1.79683998E12, 1033.0], [1.79684004E12, 2157.0100000000016]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968401E12, 1064.0], [1.79683998E12, 952.7999999999997], [1.79684004E12, 1084.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968401E12, 601.0], [1.79683998E12, 68.0], [1.79684004E12, 434.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968401E12, 874.0], [1.79683998E12, 753.0], [1.79684004E12, 833.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968401E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 290.5, "minX": 2.0, "maxY": 1075.0, "series": [{"data": [[2.0, 290.5], [41.0, 901.0], [40.0, 1040.0], [45.0, 980.0], [47.0, 1074.5], [49.0, 880.5], [48.0, 974.0], [50.0, 930.0], [51.0, 927.0], [52.0, 796.5], [53.0, 890.0], [55.0, 919.0], [54.0, 913.0], [57.0, 835.0], [56.0, 855.5], [58.0, 795.0], [59.0, 825.0], [60.0, 827.5], [61.0, 879.0], [63.0, 829.0], [62.0, 823.5], [65.0, 757.0], [64.0, 682.0], [66.0, 806.5], [67.0, 787.0], [70.0, 753.0], [68.0, 781.0], [69.0, 733.0], [72.0, 700.0], [73.0, 732.5], [77.0, 663.5], [78.0, 709.5], [80.0, 584.0], [20.0, 1075.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 80.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 287.0, "minX": 2.0, "maxY": 1075.0, "series": [{"data": [[2.0, 287.0], [41.0, 901.0], [40.0, 1040.0], [45.0, 980.0], [47.0, 1074.5], [49.0, 880.5], [48.0, 973.5], [50.0, 930.0], [51.0, 927.0], [52.0, 796.5], [53.0, 890.0], [55.0, 919.0], [54.0, 913.0], [57.0, 835.0], [56.0, 855.5], [58.0, 795.0], [59.0, 825.0], [60.0, 827.5], [61.0, 879.0], [63.0, 829.0], [62.0, 823.5], [65.0, 757.0], [64.0, 682.0], [66.0, 806.5], [67.0, 787.0], [70.0, 753.0], [68.0, 781.0], [69.0, 733.0], [72.0, 700.0], [73.0, 732.5], [77.0, 663.5], [78.0, 709.5], [80.0, 584.0], [20.0, 1075.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 80.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 29.033333333333335, "minX": 1.79683998E12, "maxY": 58.81666666666667, "series": [{"data": [[1.7968401E12, 29.033333333333335], [1.79683998E12, 29.35], [1.79684004E12, 58.81666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968401E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 28.516666666666666, "minX": 1.79683998E12, "maxY": 58.833333333333336, "series": [{"data": [[1.7968401E12, 29.85], [1.79683998E12, 28.516666666666666], [1.79684004E12, 58.833333333333336]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968401E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 28.516666666666666, "minX": 1.79683998E12, "maxY": 58.833333333333336, "series": [{"data": [[1.7968401E12, 29.85], [1.79683998E12, 28.516666666666666], [1.79684004E12, 58.833333333333336]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968401E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 28.516666666666666, "minX": 1.79683998E12, "maxY": 58.833333333333336, "series": [{"data": [[1.7968401E12, 29.85], [1.79683998E12, 28.516666666666666], [1.79684004E12, 58.833333333333336]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968401E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

