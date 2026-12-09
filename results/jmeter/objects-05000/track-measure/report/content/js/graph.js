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
        data: {"result": {"minY": 54.0, "minX": 0.0, "maxY": 2652.0, "series": [{"data": [[0.0, 54.0], [0.1, 89.0], [0.2, 125.0], [0.3, 168.0], [0.4, 188.0], [0.5, 216.0], [0.6, 228.0], [0.7, 245.0], [0.8, 269.0], [0.9, 285.0], [1.0, 305.0], [1.1, 318.0], [1.2, 332.0], [1.3, 347.0], [1.4, 365.0], [1.5, 394.0], [1.6, 423.0], [1.7, 434.0], [1.8, 448.0], [1.9, 459.0], [2.0, 466.0], [2.1, 471.0], [2.2, 473.0], [2.3, 479.0], [2.4, 482.0], [2.5, 484.0], [2.6, 487.0], [2.7, 488.0], [2.8, 490.0], [2.9, 491.0], [3.0, 493.0], [3.1, 496.0], [3.2, 498.0], [3.3, 500.0], [3.4, 504.0], [3.5, 506.0], [3.6, 511.0], [3.7, 513.0], [3.8, 516.0], [3.9, 517.0], [4.0, 520.0], [4.1, 521.0], [4.2, 525.0], [4.3, 526.0], [4.4, 529.0], [4.5, 531.0], [4.6, 533.0], [4.7, 536.0], [4.8, 538.0], [4.9, 539.0], [5.0, 542.0], [5.1, 543.0], [5.2, 545.0], [5.3, 546.0], [5.4, 549.0], [5.5, 551.0], [5.6, 553.0], [5.7, 556.0], [5.8, 557.0], [5.9, 559.0], [6.0, 561.0], [6.1, 561.0], [6.2, 563.0], [6.3, 564.0], [6.4, 564.0], [6.5, 565.0], [6.6, 567.0], [6.7, 567.0], [6.8, 568.0], [6.9, 569.0], [7.0, 570.0], [7.1, 571.0], [7.2, 573.0], [7.3, 573.0], [7.4, 575.0], [7.5, 576.0], [7.6, 578.0], [7.7, 578.0], [7.8, 579.0], [7.9, 581.0], [8.0, 582.0], [8.1, 583.0], [8.2, 584.0], [8.3, 585.0], [8.4, 586.0], [8.5, 587.0], [8.6, 589.0], [8.7, 590.0], [8.8, 590.0], [8.9, 591.0], [9.0, 592.0], [9.1, 593.0], [9.2, 594.0], [9.3, 595.0], [9.4, 595.0], [9.5, 596.0], [9.6, 598.0], [9.7, 599.0], [9.8, 599.0], [9.9, 600.0], [10.0, 601.0], [10.1, 601.0], [10.2, 603.0], [10.3, 603.0], [10.4, 604.0], [10.5, 604.0], [10.6, 605.0], [10.7, 607.0], [10.8, 608.0], [10.9, 609.0], [11.0, 609.0], [11.1, 610.0], [11.2, 610.0], [11.3, 611.0], [11.4, 612.0], [11.5, 613.0], [11.6, 614.0], [11.7, 614.0], [11.8, 615.0], [11.9, 616.0], [12.0, 616.0], [12.1, 617.0], [12.2, 617.0], [12.3, 618.0], [12.4, 618.0], [12.5, 620.0], [12.6, 621.0], [12.7, 621.0], [12.8, 623.0], [12.9, 624.0], [13.0, 625.0], [13.1, 626.0], [13.2, 627.0], [13.3, 628.0], [13.4, 629.0], [13.5, 630.0], [13.6, 631.0], [13.7, 631.0], [13.8, 632.0], [13.9, 633.0], [14.0, 634.0], [14.1, 635.0], [14.2, 636.0], [14.3, 637.0], [14.4, 638.0], [14.5, 639.0], [14.6, 640.0], [14.7, 640.0], [14.8, 641.0], [14.9, 642.0], [15.0, 642.0], [15.1, 643.0], [15.2, 644.0], [15.3, 645.0], [15.4, 646.0], [15.5, 648.0], [15.6, 649.0], [15.7, 650.0], [15.8, 650.0], [15.9, 651.0], [16.0, 652.0], [16.1, 653.0], [16.2, 654.0], [16.3, 655.0], [16.4, 656.0], [16.5, 656.0], [16.6, 657.0], [16.7, 658.0], [16.8, 658.0], [16.9, 658.0], [17.0, 659.0], [17.1, 660.0], [17.2, 660.0], [17.3, 661.0], [17.4, 661.0], [17.5, 662.0], [17.6, 663.0], [17.7, 664.0], [17.8, 665.0], [17.9, 665.0], [18.0, 666.0], [18.1, 666.0], [18.2, 667.0], [18.3, 668.0], [18.4, 668.0], [18.5, 669.0], [18.6, 670.0], [18.7, 671.0], [18.8, 671.0], [18.9, 671.0], [19.0, 672.0], [19.1, 673.0], [19.2, 673.0], [19.3, 673.0], [19.4, 674.0], [19.5, 674.0], [19.6, 675.0], [19.7, 675.0], [19.8, 676.0], [19.9, 677.0], [20.0, 677.0], [20.1, 677.0], [20.2, 678.0], [20.3, 678.0], [20.4, 679.0], [20.5, 679.0], [20.6, 680.0], [20.7, 681.0], [20.8, 681.0], [20.9, 682.0], [21.0, 683.0], [21.1, 683.0], [21.2, 683.0], [21.3, 684.0], [21.4, 684.0], [21.5, 685.0], [21.6, 686.0], [21.7, 686.0], [21.8, 687.0], [21.9, 688.0], [22.0, 688.0], [22.1, 690.0], [22.2, 690.0], [22.3, 691.0], [22.4, 692.0], [22.5, 692.0], [22.6, 693.0], [22.7, 694.0], [22.8, 694.0], [22.9, 695.0], [23.0, 696.0], [23.1, 696.0], [23.2, 697.0], [23.3, 697.0], [23.4, 698.0], [23.5, 699.0], [23.6, 699.0], [23.7, 700.0], [23.8, 700.0], [23.9, 701.0], [24.0, 701.0], [24.1, 702.0], [24.2, 703.0], [24.3, 703.0], [24.4, 704.0], [24.5, 705.0], [24.6, 705.0], [24.7, 706.0], [24.8, 707.0], [24.9, 707.0], [25.0, 707.0], [25.1, 708.0], [25.2, 709.0], [25.3, 710.0], [25.4, 711.0], [25.5, 712.0], [25.6, 712.0], [25.7, 713.0], [25.8, 714.0], [25.9, 714.0], [26.0, 715.0], [26.1, 716.0], [26.2, 716.0], [26.3, 717.0], [26.4, 718.0], [26.5, 719.0], [26.6, 719.0], [26.7, 720.0], [26.8, 721.0], [26.9, 721.0], [27.0, 721.0], [27.1, 722.0], [27.2, 722.0], [27.3, 723.0], [27.4, 723.0], [27.5, 724.0], [27.6, 725.0], [27.7, 726.0], [27.8, 726.0], [27.9, 727.0], [28.0, 727.0], [28.1, 729.0], [28.2, 729.0], [28.3, 731.0], [28.4, 731.0], [28.5, 732.0], [28.6, 732.0], [28.7, 734.0], [28.8, 735.0], [28.9, 735.0], [29.0, 736.0], [29.1, 737.0], [29.2, 738.0], [29.3, 740.0], [29.4, 740.0], [29.5, 741.0], [29.6, 742.0], [29.7, 742.0], [29.8, 743.0], [29.9, 744.0], [30.0, 744.0], [30.1, 744.0], [30.2, 745.0], [30.3, 746.0], [30.4, 747.0], [30.5, 748.0], [30.6, 749.0], [30.7, 750.0], [30.8, 751.0], [30.9, 751.0], [31.0, 753.0], [31.1, 753.0], [31.2, 754.0], [31.3, 755.0], [31.4, 755.0], [31.5, 756.0], [31.6, 756.0], [31.7, 757.0], [31.8, 758.0], [31.9, 759.0], [32.0, 760.0], [32.1, 761.0], [32.2, 761.0], [32.3, 762.0], [32.4, 763.0], [32.5, 763.0], [32.6, 764.0], [32.7, 765.0], [32.8, 765.0], [32.9, 766.0], [33.0, 766.0], [33.1, 767.0], [33.2, 768.0], [33.3, 769.0], [33.4, 769.0], [33.5, 769.0], [33.6, 770.0], [33.7, 770.0], [33.8, 771.0], [33.9, 772.0], [34.0, 772.0], [34.1, 773.0], [34.2, 774.0], [34.3, 774.0], [34.4, 775.0], [34.5, 775.0], [34.6, 777.0], [34.7, 778.0], [34.8, 779.0], [34.9, 779.0], [35.0, 780.0], [35.1, 781.0], [35.2, 782.0], [35.3, 783.0], [35.4, 784.0], [35.5, 784.0], [35.6, 786.0], [35.7, 787.0], [35.8, 788.0], [35.9, 788.0], [36.0, 789.0], [36.1, 789.0], [36.2, 790.0], [36.3, 791.0], [36.4, 792.0], [36.5, 792.0], [36.6, 793.0], [36.7, 794.0], [36.8, 794.0], [36.9, 795.0], [37.0, 795.0], [37.1, 796.0], [37.2, 796.0], [37.3, 797.0], [37.4, 797.0], [37.5, 798.0], [37.6, 799.0], [37.7, 800.0], [37.8, 801.0], [37.9, 801.0], [38.0, 802.0], [38.1, 803.0], [38.2, 803.0], [38.3, 804.0], [38.4, 805.0], [38.5, 806.0], [38.6, 807.0], [38.7, 807.0], [38.8, 807.0], [38.9, 808.0], [39.0, 808.0], [39.1, 809.0], [39.2, 810.0], [39.3, 810.0], [39.4, 811.0], [39.5, 812.0], [39.6, 813.0], [39.7, 814.0], [39.8, 814.0], [39.9, 815.0], [40.0, 816.0], [40.1, 816.0], [40.2, 817.0], [40.3, 818.0], [40.4, 819.0], [40.5, 819.0], [40.6, 820.0], [40.7, 821.0], [40.8, 822.0], [40.9, 823.0], [41.0, 823.0], [41.1, 824.0], [41.2, 825.0], [41.3, 825.0], [41.4, 825.0], [41.5, 826.0], [41.6, 827.0], [41.7, 827.0], [41.8, 828.0], [41.9, 828.0], [42.0, 829.0], [42.1, 829.0], [42.2, 830.0], [42.3, 830.0], [42.4, 831.0], [42.5, 832.0], [42.6, 832.0], [42.7, 833.0], [42.8, 833.0], [42.9, 835.0], [43.0, 836.0], [43.1, 836.0], [43.2, 837.0], [43.3, 838.0], [43.4, 839.0], [43.5, 839.0], [43.6, 839.0], [43.7, 840.0], [43.8, 841.0], [43.9, 841.0], [44.0, 842.0], [44.1, 842.0], [44.2, 842.0], [44.3, 843.0], [44.4, 843.0], [44.5, 844.0], [44.6, 845.0], [44.7, 845.0], [44.8, 846.0], [44.9, 846.0], [45.0, 847.0], [45.1, 848.0], [45.2, 848.0], [45.3, 849.0], [45.4, 849.0], [45.5, 849.0], [45.6, 850.0], [45.7, 851.0], [45.8, 852.0], [45.9, 852.0], [46.0, 853.0], [46.1, 853.0], [46.2, 853.0], [46.3, 854.0], [46.4, 854.0], [46.5, 854.0], [46.6, 855.0], [46.7, 856.0], [46.8, 856.0], [46.9, 856.0], [47.0, 857.0], [47.1, 857.0], [47.2, 858.0], [47.3, 858.0], [47.4, 858.0], [47.5, 859.0], [47.6, 859.0], [47.7, 860.0], [47.8, 860.0], [47.9, 861.0], [48.0, 861.0], [48.1, 862.0], [48.2, 862.0], [48.3, 862.0], [48.4, 863.0], [48.5, 863.0], [48.6, 863.0], [48.7, 864.0], [48.8, 864.0], [48.9, 864.0], [49.0, 865.0], [49.1, 865.0], [49.2, 866.0], [49.3, 866.0], [49.4, 867.0], [49.5, 867.0], [49.6, 868.0], [49.7, 869.0], [49.8, 869.0], [49.9, 869.0], [50.0, 870.0], [50.1, 871.0], [50.2, 871.0], [50.3, 871.0], [50.4, 872.0], [50.5, 872.0], [50.6, 873.0], [50.7, 873.0], [50.8, 873.0], [50.9, 874.0], [51.0, 874.0], [51.1, 875.0], [51.2, 875.0], [51.3, 875.0], [51.4, 876.0], [51.5, 876.0], [51.6, 876.0], [51.7, 877.0], [51.8, 877.0], [51.9, 878.0], [52.0, 878.0], [52.1, 879.0], [52.2, 879.0], [52.3, 879.0], [52.4, 880.0], [52.5, 881.0], [52.6, 881.0], [52.7, 882.0], [52.8, 882.0], [52.9, 883.0], [53.0, 883.0], [53.1, 883.0], [53.2, 884.0], [53.3, 884.0], [53.4, 885.0], [53.5, 886.0], [53.6, 886.0], [53.7, 887.0], [53.8, 887.0], [53.9, 887.0], [54.0, 888.0], [54.1, 888.0], [54.2, 889.0], [54.3, 889.0], [54.4, 889.0], [54.5, 890.0], [54.6, 890.0], [54.7, 890.0], [54.8, 891.0], [54.9, 891.0], [55.0, 892.0], [55.1, 892.0], [55.2, 893.0], [55.3, 893.0], [55.4, 894.0], [55.5, 894.0], [55.6, 895.0], [55.7, 895.0], [55.8, 895.0], [55.9, 895.0], [56.0, 896.0], [56.1, 896.0], [56.2, 897.0], [56.3, 897.0], [56.4, 898.0], [56.5, 898.0], [56.6, 899.0], [56.7, 899.0], [56.8, 900.0], [56.9, 900.0], [57.0, 901.0], [57.1, 901.0], [57.2, 901.0], [57.3, 902.0], [57.4, 902.0], [57.5, 902.0], [57.6, 903.0], [57.7, 903.0], [57.8, 903.0], [57.9, 904.0], [58.0, 904.0], [58.1, 905.0], [58.2, 905.0], [58.3, 905.0], [58.4, 906.0], [58.5, 906.0], [58.6, 907.0], [58.7, 908.0], [58.8, 908.0], [58.9, 909.0], [59.0, 909.0], [59.1, 910.0], [59.2, 910.0], [59.3, 910.0], [59.4, 911.0], [59.5, 911.0], [59.6, 912.0], [59.7, 912.0], [59.8, 912.0], [59.9, 913.0], [60.0, 914.0], [60.1, 914.0], [60.2, 915.0], [60.3, 915.0], [60.4, 916.0], [60.5, 916.0], [60.6, 917.0], [60.7, 917.0], [60.8, 917.0], [60.9, 918.0], [61.0, 918.0], [61.1, 919.0], [61.2, 919.0], [61.3, 919.0], [61.4, 920.0], [61.5, 921.0], [61.6, 921.0], [61.7, 921.0], [61.8, 922.0], [61.9, 922.0], [62.0, 923.0], [62.1, 923.0], [62.2, 923.0], [62.3, 924.0], [62.4, 924.0], [62.5, 925.0], [62.6, 925.0], [62.7, 925.0], [62.8, 926.0], [62.9, 926.0], [63.0, 927.0], [63.1, 928.0], [63.2, 928.0], [63.3, 929.0], [63.4, 929.0], [63.5, 929.0], [63.6, 930.0], [63.7, 930.0], [63.8, 930.0], [63.9, 931.0], [64.0, 931.0], [64.1, 932.0], [64.2, 932.0], [64.3, 932.0], [64.4, 933.0], [64.5, 934.0], [64.6, 934.0], [64.7, 935.0], [64.8, 936.0], [64.9, 936.0], [65.0, 937.0], [65.1, 938.0], [65.2, 938.0], [65.3, 939.0], [65.4, 939.0], [65.5, 940.0], [65.6, 940.0], [65.7, 940.0], [65.8, 941.0], [65.9, 941.0], [66.0, 942.0], [66.1, 942.0], [66.2, 942.0], [66.3, 943.0], [66.4, 944.0], [66.5, 944.0], [66.6, 945.0], [66.7, 945.0], [66.8, 945.0], [66.9, 946.0], [67.0, 947.0], [67.1, 947.0], [67.2, 947.0], [67.3, 948.0], [67.4, 948.0], [67.5, 949.0], [67.6, 949.0], [67.7, 949.0], [67.8, 950.0], [67.9, 951.0], [68.0, 951.0], [68.1, 952.0], [68.2, 952.0], [68.3, 953.0], [68.4, 954.0], [68.5, 954.0], [68.6, 955.0], [68.7, 955.0], [68.8, 956.0], [68.9, 956.0], [69.0, 957.0], [69.1, 957.0], [69.2, 957.0], [69.3, 958.0], [69.4, 958.0], [69.5, 959.0], [69.6, 960.0], [69.7, 960.0], [69.8, 961.0], [69.9, 962.0], [70.0, 962.0], [70.1, 962.0], [70.2, 962.0], [70.3, 963.0], [70.4, 963.0], [70.5, 964.0], [70.6, 964.0], [70.7, 965.0], [70.8, 965.0], [70.9, 965.0], [71.0, 965.0], [71.1, 966.0], [71.2, 967.0], [71.3, 967.0], [71.4, 967.0], [71.5, 968.0], [71.6, 968.0], [71.7, 969.0], [71.8, 969.0], [71.9, 970.0], [72.0, 970.0], [72.1, 971.0], [72.2, 971.0], [72.3, 972.0], [72.4, 972.0], [72.5, 973.0], [72.6, 973.0], [72.7, 974.0], [72.8, 974.0], [72.9, 974.0], [73.0, 975.0], [73.1, 975.0], [73.2, 976.0], [73.3, 976.0], [73.4, 977.0], [73.5, 977.0], [73.6, 978.0], [73.7, 978.0], [73.8, 979.0], [73.9, 980.0], [74.0, 980.0], [74.1, 981.0], [74.2, 982.0], [74.3, 982.0], [74.4, 983.0], [74.5, 983.0], [74.6, 983.0], [74.7, 985.0], [74.8, 986.0], [74.9, 986.0], [75.0, 987.0], [75.1, 987.0], [75.2, 988.0], [75.3, 988.0], [75.4, 989.0], [75.5, 990.0], [75.6, 991.0], [75.7, 992.0], [75.8, 992.0], [75.9, 993.0], [76.0, 994.0], [76.1, 994.0], [76.2, 995.0], [76.3, 995.0], [76.4, 996.0], [76.5, 997.0], [76.6, 997.0], [76.7, 997.0], [76.8, 998.0], [76.9, 998.0], [77.0, 999.0], [77.1, 999.0], [77.2, 1000.0], [77.3, 1000.0], [77.4, 1001.0], [77.5, 1002.0], [77.6, 1002.0], [77.7, 1003.0], [77.8, 1004.0], [77.9, 1005.0], [78.0, 1005.0], [78.1, 1006.0], [78.2, 1007.0], [78.3, 1007.0], [78.4, 1008.0], [78.5, 1008.0], [78.6, 1009.0], [78.7, 1010.0], [78.8, 1011.0], [78.9, 1012.0], [79.0, 1012.0], [79.1, 1013.0], [79.2, 1013.0], [79.3, 1015.0], [79.4, 1015.0], [79.5, 1015.0], [79.6, 1016.0], [79.7, 1017.0], [79.8, 1017.0], [79.9, 1018.0], [80.0, 1019.0], [80.1, 1019.0], [80.2, 1020.0], [80.3, 1020.0], [80.4, 1021.0], [80.5, 1021.0], [80.6, 1021.0], [80.7, 1022.0], [80.8, 1023.0], [80.9, 1024.0], [81.0, 1025.0], [81.1, 1026.0], [81.2, 1026.0], [81.3, 1027.0], [81.4, 1027.0], [81.5, 1028.0], [81.6, 1028.0], [81.7, 1029.0], [81.8, 1029.0], [81.9, 1030.0], [82.0, 1031.0], [82.1, 1031.0], [82.2, 1032.0], [82.3, 1033.0], [82.4, 1034.0], [82.5, 1034.0], [82.6, 1035.0], [82.7, 1035.0], [82.8, 1036.0], [82.9, 1036.0], [83.0, 1037.0], [83.1, 1037.0], [83.2, 1038.0], [83.3, 1038.0], [83.4, 1039.0], [83.5, 1039.0], [83.6, 1039.0], [83.7, 1040.0], [83.8, 1040.0], [83.9, 1041.0], [84.0, 1042.0], [84.1, 1042.0], [84.2, 1043.0], [84.3, 1043.0], [84.4, 1043.0], [84.5, 1044.0], [84.6, 1044.0], [84.7, 1045.0], [84.8, 1045.0], [84.9, 1046.0], [85.0, 1046.0], [85.1, 1047.0], [85.2, 1047.0], [85.3, 1048.0], [85.4, 1048.0], [85.5, 1048.0], [85.6, 1049.0], [85.7, 1050.0], [85.8, 1051.0], [85.9, 1051.0], [86.0, 1052.0], [86.1, 1052.0], [86.2, 1053.0], [86.3, 1053.0], [86.4, 1054.0], [86.5, 1055.0], [86.6, 1056.0], [86.7, 1056.0], [86.8, 1058.0], [86.9, 1058.0], [87.0, 1059.0], [87.1, 1060.0], [87.2, 1061.0], [87.3, 1061.0], [87.4, 1062.0], [87.5, 1063.0], [87.6, 1064.0], [87.7, 1065.0], [87.8, 1066.0], [87.9, 1066.0], [88.0, 1067.0], [88.1, 1067.0], [88.2, 1068.0], [88.3, 1069.0], [88.4, 1070.0], [88.5, 1071.0], [88.6, 1071.0], [88.7, 1072.0], [88.8, 1073.0], [88.9, 1073.0], [89.0, 1074.0], [89.1, 1074.0], [89.2, 1075.0], [89.3, 1076.0], [89.4, 1076.0], [89.5, 1077.0], [89.6, 1078.0], [89.7, 1078.0], [89.8, 1079.0], [89.9, 1079.0], [90.0, 1080.0], [90.1, 1081.0], [90.2, 1082.0], [90.3, 1083.0], [90.4, 1084.0], [90.5, 1085.0], [90.6, 1087.0], [90.7, 1087.0], [90.8, 1088.0], [90.9, 1089.0], [91.0, 1089.0], [91.1, 1090.0], [91.2, 1092.0], [91.3, 1093.0], [91.4, 1093.0], [91.5, 1094.0], [91.6, 1094.0], [91.7, 1095.0], [91.8, 1097.0], [91.9, 1099.0], [92.0, 1099.0], [92.1, 1100.0], [92.2, 1102.0], [92.3, 1104.0], [92.4, 1105.0], [92.5, 1106.0], [92.6, 1107.0], [92.7, 1108.0], [92.8, 1109.0], [92.9, 1109.0], [93.0, 1111.0], [93.1, 1112.0], [93.2, 1113.0], [93.3, 1114.0], [93.4, 1116.0], [93.5, 1118.0], [93.6, 1118.0], [93.7, 1121.0], [93.8, 1123.0], [93.9, 1125.0], [94.0, 1127.0], [94.1, 1128.0], [94.2, 1131.0], [94.3, 1132.0], [94.4, 1133.0], [94.5, 1135.0], [94.6, 1136.0], [94.7, 1139.0], [94.8, 1141.0], [94.9, 1142.0], [95.0, 1143.0], [95.1, 1144.0], [95.2, 1146.0], [95.3, 1148.0], [95.4, 1150.0], [95.5, 1152.0], [95.6, 1156.0], [95.7, 1157.0], [95.8, 1158.0], [95.9, 1159.0], [96.0, 1160.0], [96.1, 1162.0], [96.2, 1164.0], [96.3, 1165.0], [96.4, 1166.0], [96.5, 1168.0], [96.6, 1170.0], [96.7, 1171.0], [96.8, 1172.0], [96.9, 1173.0], [97.0, 1174.0], [97.1, 1175.0], [97.2, 1178.0], [97.3, 1181.0], [97.4, 1183.0], [97.5, 1185.0], [97.6, 1187.0], [97.7, 1190.0], [97.8, 1193.0], [97.9, 1196.0], [98.0, 1200.0], [98.1, 1203.0], [98.2, 1204.0], [98.3, 1207.0], [98.4, 1212.0], [98.5, 1218.0], [98.6, 1224.0], [98.7, 1229.0], [98.8, 1235.0], [98.9, 1242.0], [99.0, 1256.0], [99.1, 1284.0], [99.2, 1395.0], [99.3, 1635.0], [99.4, 1730.0], [99.5, 1793.0], [99.6, 1901.0], [99.7, 1997.0], [99.8, 2072.0], [99.9, 2173.0], [100.0, 2652.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1378.0, "series": [{"data": [[0.0, 7.0], [2100.0, 7.0], [2200.0, 4.0], [600.0, 934.0], [2600.0, 1.0], [700.0, 946.0], [200.0, 35.0], [800.0, 1287.0], [900.0, 1378.0], [1000.0, 1007.0], [1100.0, 398.0], [300.0, 38.0], [1200.0, 79.0], [1300.0, 5.0], [1400.0, 2.0], [1500.0, 4.0], [100.0, 23.0], [400.0, 118.0], [1600.0, 5.0], [1700.0, 10.0], [1800.0, 5.0], [1900.0, 8.0], [500.0, 444.0], [2000.0, 8.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2600.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 52.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6478.0, "series": [{"data": [[0.0, 223.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6478.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 52.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 23.261718750000014, "minX": 1.7968377E12, "maxY": 49.79675952245586, "series": [{"data": [[1.79683782E12, 49.58878818395435], [1.79683776E12, 49.79675952245586], [1.7968377E12, 23.261718750000014]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683782E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 171.6153846153846, "minX": 1.0, "maxY": 1159.0, "series": [{"data": [[2.0, 862.0], [3.0, 871.0], [4.0, 878.0], [5.0, 889.0], [6.0, 875.0], [7.0, 892.0], [8.0, 439.66666666666663], [9.0, 500.7272727272727], [10.0, 171.6153846153846], [11.0, 252.11111111111111], [12.0, 425.75], [13.0, 455.0], [14.0, 333.5454545454546], [15.0, 414.0909090909091], [16.0, 461.40000000000003], [17.0, 345.0909090909091], [18.0, 397.9], [19.0, 545.25], [20.0, 610.3], [21.0, 534.0], [22.0, 408.08333333333326], [23.0, 397.8], [24.0, 574.5999999999999], [25.0, 661.75], [26.0, 714.75], [27.0, 669.6363636363635], [28.0, 613.4545454545455], [29.0, 584.1], [30.0, 589.5833333333334], [31.0, 923.75], [32.0, 739.6666666666666], [33.0, 785.4166666666666], [34.0, 813.2000000000002], [35.0, 789.3000000000001], [36.0, 710.9166666666666], [37.0, 672.5714285714288], [39.0, 848.9], [38.0, 1159.0], [40.0, 912.1538461538462], [41.0, 871.7692307692308], [42.0, 645.2105263157895], [43.0, 647.1666666666666], [44.0, 725.2500000000001], [45.0, 945.25], [46.0, 889.75], [47.0, 948.6666666666665], [48.0, 891.7500000000001], [49.0, 778.4166666666667], [50.0, 868.8012010113783], [1.0, 855.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.69909669776402, 854.41107655857]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 746.6666666666666, "minX": 1.7968377E12, "maxY": 480123.6, "series": [{"data": [[1.79683782E12, 406565.6666666667], [1.79683776E12, 480123.6], [1.7968377E12, 34938.2]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683782E12, 8688.75], [1.79683776E12, 10260.833333333334], [1.7968377E12, 746.6666666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683782E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 490.23828125000006, "minX": 1.7968377E12, "maxY": 897.6159785162823, "series": [{"data": [[1.79683782E12, 897.6159785162823], [1.79683776E12, 844.3260375213191], [1.7968377E12, 490.23828125000006]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683782E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 490.12890624999994, "minX": 1.7968377E12, "maxY": 897.603222557905, "series": [{"data": [[1.79683782E12, 897.603222557905], [1.79683776E12, 844.2967595224577], [1.7968377E12, 490.12890624999994]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683782E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 9.194360523665662, "minX": 1.7968377E12, "maxY": 51.08984374999998, "series": [{"data": [[1.79683782E12, 9.194360523665662], [1.79683776E12, 12.36128482092099], [1.7968377E12, 51.08984374999998]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683782E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 54.0, "minX": 1.7968377E12, "maxY": 2652.0, "series": [{"data": [[1.79683782E12, 2219.0], [1.79683776E12, 2290.0], [1.7968377E12, 2652.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683782E12, 1087.0], [1.79683776E12, 1076.1], [1.7968377E12, 751.3]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683782E12, 1200.1999999999998], [1.79683776E12, 1309.1099999999983], [1.7968377E12, 1286.44]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683782E12, 1141.0], [1.79683776E12, 1152.0], [1.7968377E12, 880.1999999999994]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683782E12, 467.0], [1.79683776E12, 417.0], [1.7968377E12, 54.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683782E12, 910.0], [1.79683776E12, 853.0], [1.7968377E12, 496.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683782E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 141.0, "minX": 28.0, "maxY": 1169.0, "series": [{"data": [[37.0, 141.0], [39.0, 391.0], [38.0, 1078.0], [41.0, 894.5], [40.0, 1037.0], [42.0, 1076.0], [43.0, 1000.5], [44.0, 939.5], [45.0, 1169.0], [47.0, 1013.5], [46.0, 1044.5], [48.0, 981.0], [49.0, 984.0], [50.0, 848.5], [51.0, 973.0], [53.0, 955.5], [52.0, 935.5], [55.0, 989.5], [54.0, 963.5], [57.0, 925.0], [56.0, 920.0], [58.0, 859.0], [59.0, 809.0], [60.0, 862.0], [61.0, 829.0], [63.0, 840.5], [62.0, 816.0], [66.0, 730.0], [64.0, 754.0], [65.0, 727.0], [67.0, 988.0], [69.0, 800.5], [68.0, 825.5], [70.0, 937.0], [74.0, 767.0], [72.0, 727.0], [75.0, 669.0], [78.0, 850.0], [80.0, 672.5], [81.0, 572.5], [83.0, 578.0], [85.0, 604.0], [90.0, 624.0], [92.0, 663.0], [28.0, 965.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 92.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 141.0, "minX": 28.0, "maxY": 1169.0, "series": [{"data": [[37.0, 141.0], [39.0, 391.0], [38.0, 1078.0], [41.0, 894.5], [40.0, 1037.0], [42.0, 1076.0], [43.0, 1000.5], [44.0, 939.5], [45.0, 1169.0], [47.0, 1013.5], [46.0, 1044.5], [48.0, 981.0], [49.0, 984.0], [50.0, 848.5], [51.0, 973.0], [53.0, 955.5], [52.0, 935.5], [55.0, 989.5], [54.0, 963.5], [57.0, 925.0], [56.0, 920.0], [58.0, 859.0], [59.0, 808.0], [60.0, 862.0], [61.0, 829.0], [63.0, 840.5], [62.0, 816.0], [66.0, 730.0], [64.0, 754.0], [65.0, 727.0], [67.0, 988.0], [69.0, 800.5], [68.0, 825.5], [70.0, 937.0], [74.0, 767.0], [72.0, 727.0], [75.0, 669.0], [78.0, 850.0], [80.0, 672.5], [81.0, 572.5], [83.0, 578.0], [85.0, 604.0], [90.0, 624.0], [92.0, 663.0], [28.0, 965.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 92.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 4.9, "minX": 1.7968377E12, "maxY": 58.833333333333336, "series": [{"data": [[1.79683782E12, 48.81666666666667], [1.79683776E12, 58.833333333333336], [1.7968377E12, 4.9]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683782E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 4.266666666666667, "minX": 1.7968377E12, "maxY": 58.63333333333333, "series": [{"data": [[1.79683782E12, 49.65], [1.79683776E12, 58.63333333333333], [1.7968377E12, 4.266666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683782E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 4.266666666666667, "minX": 1.7968377E12, "maxY": 58.63333333333333, "series": [{"data": [[1.79683782E12, 49.65], [1.79683776E12, 58.63333333333333], [1.7968377E12, 4.266666666666667]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683782E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 4.266666666666667, "minX": 1.7968377E12, "maxY": 58.63333333333333, "series": [{"data": [[1.79683782E12, 49.65], [1.79683776E12, 58.63333333333333], [1.7968377E12, 4.266666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683782E12, "title": "Total Transactions Per Second"}},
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

